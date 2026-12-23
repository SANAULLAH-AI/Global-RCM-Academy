import { ArrowRight, Send } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { PageContainer } from '../components/ui/PageContainer';
import { matchPrototypeResponse, SUGGESTED_ASSISTANT_PROMPTS } from '../data/assistant';
import { ROUTES } from '../routes/routes';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  relatedRoute?: { label: string; to: string };
}

export function AssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Welcome to the AI Learning Assistant interface prototype. Select a suggested question or type a topic to preview how guided explanations and curriculum links will appear once a server-side AI service is integrated.',
    },
  ]);
  const [draft, setDraft] = useState('');

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const match = matchPrototypeResponse(trimmed);
    const stamp = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: trimmed },
      {
        id: `a-${stamp}`,
        sender: 'assistant',
        text: match.reply,
        relatedRoute: match.relatedRoute,
      },
    ]);
    setDraft('');
  };

  return (
    <div className="py-10 lg:py-12">
      <PageContainer width="default">
        <Breadcrumbs items={[{ label: 'Home', to: ROUTES.home }, { label: 'AI Learning Assistant' }]} />

        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#B45309]">UI Prototype · No Live AI Service Connected</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            AI Learning Assistant
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            Interactive interface preview demonstrating future citation-grounded study assistance.
            In this first milestone, replies are matched locally against starter sample records.
            Never enter real patient or Protected Health Information (PHI).
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Suggested Questions Sidebar */}
          <aside className="lg:col-span-4 space-y-3">
            <h2 className="text-sm font-semibold text-[#0B1F3A]">Suggested starter questions</h2>
            {SUGGESTED_ASSISTANT_PROMPTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => sendMessage(item.label)}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white p-4 text-left hover:border-[#0F766E] transition-colors cursor-pointer"
              >
                <p className="text-[11px] font-medium text-[#0F766E]">{item.category}</p>
                <p className="mt-1 text-sm font-medium text-[#0B1F3A] leading-snug">{item.label}</p>
              </button>
            ))}

            <Card tone="subtle" padding="sm" className="mt-4">
              <p className="text-xs font-semibold text-[#0B1F3A]">Future integration plan</p>
              <p className="mt-1 text-xs text-[#64748B] leading-relaxed">
                Planned connection via a secure server-side Node.js endpoint powered by Gemini AI,
                grounded strictly in approved Global RCM Academy lessons and public citations.
              </p>
            </Card>
          </aside>

          {/* Chat Thread */}
          <section className="lg:col-span-8 flex flex-col rounded-lg border border-[#E2E8F0] bg-white overflow-hidden min-h-[520px]">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#0B1F3A]">Study Assistant Preview</span>
              <span className="text-[#B45309] font-medium">Prototype mode (local sample matching)</span>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#0B1F3A] text-white'
                        : 'bg-[#F3F6FA] text-[#0F172A] border border-[#E2E8F0]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.relatedRoute && (
                      <Link
                        to={msg.relatedRoute.to}
                        className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
                      >
                        <span>{msg.relatedRoute.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(draft);
              }}
              className="border-t border-[#E2E8F0] p-4 bg-[#F8FAFC]"
            >
              <div className="flex gap-2.5">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask about RCM stages, rejections vs. denials, CARC, or global scope..."
                  aria-label="Message AI assistant prototype"
                  className="h-11 flex-1 rounded-md border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0F766E] focus:outline-none"
                />
                <Button type="submit" variant="primary" size="md" className="h-11">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send</span>
                </Button>
              </div>
              <p className="mt-2 text-[11px] text-[#64748B]">
                Educational prototype only. Do not submit real patient records, identifiers, or legal queries.
              </p>
            </form>
          </section>
        </div>
      </PageContainer>
    </div>
  );
}
