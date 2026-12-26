import React, { useState } from 'react';
import { Bot, KeyRound, Send, Sparkles } from 'lucide-react';
import { ModalDialog } from './ModalDialog';
import { STORAGE_KEYS, loadStorage, saveStorage } from '../utils/storage';

interface TutorRule {
  keywords: string[];
  guidance: string;
}

interface InPillTutorDrawerProps {
  open: boolean;
  onClose: () => void;
  domainTitle: string;
  contextSummary: string;
  suggestedPrompts: string[];
  rules: TutorRule[];
}

interface ChatTurn {
  role: 'mentor' | 'student';
  text: string;
}

interface TutorApiConfig {
  geminiApiKey: string;
}

export const InPillTutorDrawer: React.FC<InPillTutorDrawerProps> = ({
  open,
  onClose,
  domainTitle,
  contextSummary,
  suggestedPrompts,
  rules,
}) => {
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: 'mentor',
      text: `Rigorous Socratic Mentor active for ${domainTitle}. Ask me to stress-test a distinction, walk through a scenario without giving away quiz answers prematurely, or challenge your reasoning.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [apiConfig, setApiConfig] = useState<TutorApiConfig>(() =>
    loadStorage(STORAGE_KEYS.TUTOR_CONFIG, { geminiApiKey: '' })
  );
  const [loading, setLoading] = useState(false);

  const generateOfflineSocraticReply = (question: string): string => {
    const q = question.toLowerCase();
    for (const r of rules) {
      if (r.keywords.some((kw) => q.includes(kw.toLowerCase()))) {
        return `Socratic Check: ${r.guidance}\n\nNow test yourself: apply that distinction to a concrete example in your own words before checking the quiz.`;
      }
    }
    return `Let’s break "${question.trim()}" against today’s core lens (${contextSummary}):\n1. First identify WHO holds accountability vs. operational custody.\n2. Next ask WHEN in time the mechanism acts (before an error/event, during detection, or after as a correction/adjustment).\n3. Try naming a specific keyword from this module (e.g., normal balance, control type, exception, or ratio) to get a targeted drill hint.`;
  };

  const handleAsk = async (promptText?: string) => {
    const text = (promptText ?? input).trim();
    if (!text) return;
    setInput('');
    setMessages((prev) => [...prev, { role: 'student', text }]);

    if (apiConfig.geminiApiKey.trim()) {
      setLoading(true);
      try {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
            apiConfig.geminiApiKey.trim()
          )}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `You are a rigorous, honest Socratic mentor for ${domainTitle}. Current lesson context: ${contextSummary}. Lead with the sharpest distinction or critique, keep under 130 words, and end with one Socratic check question. Student asks: ${text}`,
                    },
                  ],
                },
              ],
            }),
          }
        );
        const data = (await resp.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiReply) {
          setMessages((prev) => [...prev, { role: 'mentor', text: aiReply }]);
          setLoading(false);
          return;
        }
      } catch {
        // Gracefully fall back to offline rule-based Socratic engine
      }
      setLoading(false);
    }

    const offlineReply = generateOfflineSocraticReply(text);
    setMessages((prev) => [...prev, { role: 'mentor', text: offlineReply }]);
  };

  const handleSaveKey = (val: string) => {
    const next = { geminiApiKey: val };
    setApiConfig(next);
    saveStorage(STORAGE_KEYS.TUTOR_CONFIG, next);
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      variant="drawer"
      title={`In-Pill Tutor · ${domainTitle}`}
      subtitle="Offline Socratic rule engine + optional local API key hook"
    >
      <div className="flex h-[calc(100svh-8.5rem)] flex-col justify-between gap-4">
        <div className="space-y-3 overflow-y-auto pr-1">
          <div className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
              {apiConfig.geminiApiKey ? 'Live Gemini API Hook Active' : 'Offline Socratic Rule Engine Active'}
            </span>
            <button
              type="button"
              onClick={() => setShowKeyConfig((v) => !v)}
              className="inline-flex items-center gap-1 font-semibold text-[var(--accent-burgundy)] hover:underline"
            >
              <KeyRound className="h-3 w-3" />
              API Hook
            </button>
          </div>

          {showKeyConfig && (
            <div className="desk-card rounded-md p-3 text-xs">
              <label className="block font-semibold text-[var(--text-primary)]">
                Optional Gemini API Key (stored strictly in local browser `daily_reps_v1_tutor_config`)
              </label>
              <input
                type="password"
                value={apiConfig.geminiApiKey}
                onChange={(e) => handleSaveKey(e.target.value)}
                placeholder="Leave blank to use 100% offline Socratic hints"
                className="font-mono-code mt-1.5 w-full rounded border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {suggestedPrompts.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => handleAsk(sp)}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
              >
                {sp}
              </button>
            ))}
          </div>

          <div className="space-y-2.5 pt-1">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`rounded-lg p-3 text-xs leading-relaxed whitespace-pre-line ${
                  m.role === 'mentor'
                    ? 'desk-sheet border-l-4 border-l-[var(--accent-burgundy)] text-[var(--text-primary)]'
                    : 'ml-6 bg-[var(--bg-header)] text-[#F7F3EB]'
                }`}
              >
                <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider opacity-75">
                  {m.role === 'mentor' ? (
                    <>
                      <Bot className="h-3 w-3 text-[var(--accent-gold)]" />
                      <span>Socratic Mentor</span>
                    </>
                  ) : (
                    <span>You</span>
                  )}
                </div>
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="desk-card rounded-lg p-3 text-xs italic text-[var(--text-muted)]">
                Formulating Socratic challenge...
              </div>
            )}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk();
          }}
          className="flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask for a Socratic hint or test an edge case..."
            className="flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-primary)]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-burgundy)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-burgundy-hover)]"
          >
            <Send className="h-3.5 w-3.5" />
            Ask
          </button>
        </form>
      </div>
    </ModalDialog>
  );
};
