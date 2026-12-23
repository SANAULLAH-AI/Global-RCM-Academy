import { useCallback, useEffect, useState } from 'react';
import type { UserProgress } from '../types/models';

const STORAGE_KEY = 'global-rcm-academy-progress-v1';

const DEFAULT_PROGRESS: UserProgress = {
  userId: 'local-guest',
  enrolledCourseIds: ['course-rcm-orientation', 'course-coding-principles'],
  completedLessonIds: ['lesson-rcm-101'],
  bookmarkedIds: ['lesson-rcm-102', 'term-carc'],
  notes: [
    {
      id: 'note-demo-1',
      title: 'Front-End vs. Back-End Distinction (Sample Note)',
      body: 'Front-end checks happen prior to service delivery (registration, eligibility, prior auth). Back-end handles claim submission, remittance posting, and denial recovery.',
      linkedRoute: '/courses/course-rcm-orientation/lessons/lesson-rcm-101',
      updatedAt: '2026-12-22T11:30:00.000Z',
    },
  ],
  lastAccessed: {
    courseId: 'course-rcm-orientation',
    lessonId: 'lesson-rcm-102',
    timestamp: '2026-12-22T12:00:00.000Z',
  },
  studyStreakDays: 3,
  weeklyGoalMinutes: 60,
  weeklyCompletedMinutes: 25,
  completedQuizIds: [],
  updatedAt: '2026-12-22T12:00:00.000Z',
};

function readInitialProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      enrolledCourseIds: Array.isArray(parsed.enrolledCourseIds)
        ? parsed.enrolledCourseIds
        : DEFAULT_PROGRESS.enrolledCourseIds,
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : DEFAULT_PROGRESS.completedLessonIds,
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds)
        ? parsed.bookmarkedIds
        : DEFAULT_PROGRESS.bookmarkedIds,
      notes: Array.isArray(parsed.notes) ? parsed.notes : DEFAULT_PROGRESS.notes,
      completedQuizIds: Array.isArray(parsed.completedQuizIds)
        ? parsed.completedQuizIds
        : DEFAULT_PROGRESS.completedQuizIds,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => readInitialProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const toggleCourseEnrollment = useCallback((courseId: string) => {
    setProgress((prev) => {
      const exists = prev.enrolledCourseIds.includes(courseId);
      const enrolledCourseIds = exists
        ? prev.enrolledCourseIds.filter((id) => id !== courseId)
        : [...prev.enrolledCourseIds, courseId];
      return { ...prev, enrolledCourseIds, updatedAt: new Date().toISOString() };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string, durationMinutes = 8) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      const delta = exists ? -durationMinutes : durationMinutes;
      return {
        ...prev,
        completedLessonIds,
        weeklyCompletedMinutes: Math.max(0, prev.weeklyCompletedMinutes + delta),
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const toggleBookmark = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedIds.includes(itemId);
      const bookmarkedIds = exists
        ? prev.bookmarkedIds.filter((id) => id !== itemId)
        : [...prev.bookmarkedIds, itemId];
      return { ...prev, bookmarkedIds, updatedAt: new Date().toISOString() };
    });
  }, []);

  const addNote = useCallback((title: string, body: string, linkedRoute?: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: [
        {
          id: `note-${Date.now()}`,
          title: title.trim() || 'Untitled Note',
          body: body.trim(),
          linkedRoute,
          updatedAt: new Date().toISOString(),
        },
        ...prev.notes,
      ],
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const deleteNote = useCallback((noteId: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const markLessonAccessed = useCallback((courseId: string, lessonId: string) => {
    setProgress((prev) => {
      const enrolledCourseIds = prev.enrolledCourseIds.includes(courseId)
        ? prev.enrolledCourseIds
        : [...prev.enrolledCourseIds, courseId];
      if (
        prev.lastAccessed?.courseId === courseId &&
        prev.lastAccessed?.lessonId === lessonId &&
        prev.enrolledCourseIds.includes(courseId)
      ) {
        return prev;
      }
      return {
        ...prev,
        enrolledCourseIds,
        lastAccessed: { courseId, lessonId, timestamp: new Date().toISOString() },
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const markQuizCompleted = useCallback((quizId: string) => {
    setProgress((prev) => {
      if (prev.completedQuizIds.includes(quizId)) return prev;
      return {
        ...prev,
        completedQuizIds: [...prev.completedQuizIds, quizId],
        weeklyCompletedMinutes: prev.weeklyCompletedMinutes + 5,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  return {
    progress,
    toggleCourseEnrollment,
    toggleLessonComplete,
    toggleBookmark,
    addNote,
    deleteNote,
    markLessonAccessed,
    markQuizCompleted,
  };
}
