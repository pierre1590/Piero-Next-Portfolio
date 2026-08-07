'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useMemo, useRef } from 'react';
import { ArrowUp, RotateCcw, Square } from 'lucide-react';

export default function PierobotChatPanel() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    status,
    setInput,
    error,
    stop,
    reload,
    sendMessage,
  } = useChat({
    api: '/api/chat',
  });

  console.log('Pieobot endpoint:', '/api/chat');

  const scrollRef = useRef<HTMLDivElement>(null);

  const quickActions = useMemo(
    () => [
      'Chi è Piero Sabino?',
      'Mostrami i progetti principali',
      'Quali tecnologie usa?',
      'Come posso contattarlo?',
    ],
    []
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, status]);

  const isBusy = status === 'submitted' || status === 'streaming';
  const hasMessages = messages.length > 0;

  const handleQuickAction = async (text: string) => {
    await sendMessage({ text });
  };

 

  return (
    <div className="flex h-full flex-col rounded-3xl bg-white dark:bg-neutral-950">
      <div className="border-b border-neutral-200 px-4 py-3 dark:border-neutral-800">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            <div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                Pierobot
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Chat AI del portfolio
              </p>
            </div>
          </div>

          {hasMessages && !isBusy && (
            <button
              type="button"
              onClick={() => reload()}
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2 text-xs text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900"
            >
              <RotateCcw size={14} />
              Rigenera
            </button>
          )}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {!hasMessages && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-sky-600 px-4 py-4 text-sm leading-6 text-white">
              Ciao! Posso raccontarti chi è Piero, mostrarti i progetti,
              spiegarti lo stack e aiutarti a trovare i contatti.
            </div>

            <div className="flex flex-wrap gap-2">
              {quickActions.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleQuickAction(label)}
                  className="rounded-full border border-neutral-200 px-3 py-2 text-xs text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === 'user'
                  ? 'bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900'
                  : 'bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100'
              }`}
            >
              {message.parts?.map((part, index) => {
                if (part.type === 'text') {
                  return <p key={index}>{part.text}</p>;
                }
                return null;
              })}
            </div>
          </div>
        ))}

        {isBusy && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-neutral-100 px-4 py-3 text-sm text-neutral-500 dark:bg-neutral-800 dark:text-neutral-300">
              Pierobot sta scrivendo...
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/40 dark:text-red-300">
            Si è verificato un errore nella risposta del chatbot.
          </div>
        )}
      </div>

      <div className="border-t border-neutral-200 p-4 dark:border-neutral-800">
        {isBusy && (
          <div className="mb-3">
            <button
              type="button"
              onClick={() => stop()}
              className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-3 py-2 text-xs text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900"
            >
              <Square size={14} />
              Ferma risposta
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="flex items-end gap-2">
            <textarea
              name="prompt"
              value={input}
              onChange={handleInputChange}
              placeholder="Scrivi un messaggio a Pierobot..."
              rows={2}
              className="min-h-[56px] flex-1 resize-none rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-sky-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100"
            />

            <button
              type="submit"
             disabled={isBusy || !(input ?? '').trim()}
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-600 text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}