import { createContext, type ReactNode, useCallback, useContext, useState } from 'react';
import type {
  TutorConversation,
  TutorMessage,
  TutorPersonalizationPrefs,
  TutorState,
  TutorSyncAdapter,
} from '../types/tutor';

export const TUTOR_STORAGE_KEY = 'global-rcm-academy-tutor-v1';

const DEFAULT_PREFS: TutorPersonalizationPrefs = {
  useCompletedLessons: true,
  useAssessmentResults: true,
  useTrainingLabScores: true,
  useCareerPathway: true,
  useBookmarksAndGlossary: true,
};

function createEmptyTutorState(): TutorState {
  return {
    version: 1,
    conversations: [],
    activeConversationId: null,
    personalization: { ...DEFAULT_PREFS },
    updatedAt: new Date().toISOString(),
  };
}

export const localTutorSyncAdapter: TutorSyncAdapter = {
  mode: 'local-storage',
  load() {
    try {
      const raw = window.localStorage.getItem(TUTOR_STORAGE_KEY);
      if (!raw) return createEmptyTutorState();
      const parsed = JSON.parse(raw) as Partial<TutorState>;
      if (parsed.version !== 1) return createEmptyTutorState();
      return {
        version: 1,
        conversations: Array.isArray(parsed.conversations) ? parsed.conversations : [],
        activeConversationId: parsed.activeConversationId ?? null,
        personalization: { ...DEFAULT_PREFS, ...(parsed.personalization ?? {}) },
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    } catch {
      return createEmptyTutorState();
    }
  },
  save(next) {
    try {
      window.localStorage.setItem(TUTOR_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or restricted mode failures cleanly
    }
  },
};

interface TutorContextValue {
  state: TutorState;
  activeConversation: TutorConversation | null;
  startNewConversation: (title?: string) => string;
  selectConversation: (id: string) => void;
  appendMessages: (conversationId: string, newMessages: TutorMessage[], suggestedTitle?: string) => void;
  setMessageFeedback: (conversationId: string, messageId: string, feedback: 'helpful' | 'not-helpful') => void;
  deleteConversation: (id: string) => void;
  clearAllConversations: () => void;
  updatePersonalization: (patch: Partial<TutorPersonalizationPrefs>) => void;
}

const TutorContext = createContext<TutorContextValue | null>(null);

export function TutorProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<TutorState>(() => localTutorSyncAdapter.load());

  const persist = useCallback((updater: (prev: TutorState) => TutorState) => {
    setState((prev) => {
      const next = { ...updater(prev), updatedAt: new Date().toISOString() };
      localTutorSyncAdapter.save(next);
      return next;
    });
  }, []);

  const activeConversation =
    state.conversations.find((c) => c.id === state.activeConversationId) ??
    state.conversations[0] ??
    null;

  const startNewConversation = useCallback(
    (title = 'New Study Session') => {
      const id = `conv-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const now = new Date().toISOString();
      persist((prev) => ({
        ...prev,
        activeConversationId: id,
        conversations: [
          { id, title, createdAt: now, updatedAt: now, messages: [] },
          ...prev.conversations,
        ].slice(0, 40),
      }));
      return id;
    },
    [persist]
  );

  const selectConversation = useCallback(
    (id: string) => {
      persist((prev) => ({ ...prev, activeConversationId: id }));
    },
    [persist]
  );

  const appendMessages = useCallback(
    (conversationId: string, newMessages: TutorMessage[], suggestedTitle?: string) => {
      const now = new Date().toISOString();
      persist((prev) => {
        const exists = prev.conversations.some((c) => c.id === conversationId);
        if (!exists) {
          return {
            ...prev,
            activeConversationId: conversationId,
            conversations: [
              {
                id: conversationId,
                title: (suggestedTitle ?? 'Study Session').slice(0, 60),
                createdAt: now,
                updatedAt: now,
                messages: [...newMessages],
              },
              ...prev.conversations,
            ].slice(0, 40),
          };
        }
        return {
          ...prev,
          activeConversationId: conversationId,
          conversations: prev.conversations.map((c) => {
            if (c.id !== conversationId) return c;
            const shouldRename = c.messages.length === 0 && suggestedTitle;
            return {
              ...c,
              title: shouldRename ? suggestedTitle.slice(0, 60) : c.title,
              updatedAt: now,
              messages: [...c.messages, ...newMessages],
            };
          }),
        };
      });
    },
    [persist]
  );

  const setMessageFeedback = useCallback(
    (conversationId: string, messageId: string, feedback: 'helpful' | 'not-helpful') => {
      persist((prev) => ({
        ...prev,
        conversations: prev.conversations.map((c) => {
          if (c.id !== conversationId) return c;
          return {
            ...c,
            messages: c.messages.map((m) =>
              m.id === messageId ? { ...m, feedback } : m
            ),
          };
        }),
      }));
    },
    [persist]
  );

  const deleteConversation = useCallback(
    (id: string) => {
      persist((prev) => {
        const remaining = prev.conversations.filter((c) => c.id !== id);
        return {
          ...prev,
          conversations: remaining,
          activeConversationId:
            prev.activeConversationId === id ? remaining[0]?.id ?? null : prev.activeConversationId,
        };
      });
    },
    [persist]
  );

  const clearAllConversations = useCallback(() => {
    persist((prev) => ({
      ...prev,
      conversations: [],
      activeConversationId: null,
    }));
  }, [persist]);

  const updatePersonalization = useCallback(
    (patch: Partial<TutorPersonalizationPrefs>) => {
      persist((prev) => ({
        ...prev,
        personalization: { ...prev.personalization, ...patch },
      }));
    },
    [persist]
  );

  return (
    <TutorContext.Provider
      value={{
        state,
        activeConversation,
        startNewConversation,
        selectConversation,
        appendMessages,
        setMessageFeedback,
        deleteConversation,
        clearAllConversations,
        updatePersonalization,
      }}
    >
      {children}
    </TutorContext.Provider>
  );
}

export function useTutorStore(): TutorContextValue {
  const ctx = useContext(TutorContext);
  if (!ctx) throw new Error('useTutorStore must be used inside TutorProvider');
  return ctx;
}
