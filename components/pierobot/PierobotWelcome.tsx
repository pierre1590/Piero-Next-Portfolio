'use client';

import Image from 'next/image';

type Props = {
  onStart: () => void;
};

export default function PierobotWelcome({ onStart }: Props) {
  return (
    <div className="flex h-full flex-col justify-between rounded-3xl bg-white p-4 dark:bg-neutral-950">
      <div className="space-y-4">
        <div className="flex items-end gap-3">
          <div className="pierobot-avatar shrink-0">
            <Image
              src="/Pierobot.png"
              alt="Pierobot avatar"
              width={112}
              height={112}
              className="object-contain"
              priority
            />
          </div>

          <div className="pierobot-bubble relative flex-1 rounded-2xl bg-sky-600 px-4 py-4 text-white shadow-lg">
            <div className="absolute bottom-5 left-[-8px] h-4 w-4 rotate-45 bg-sky-600" />
            <p className="text-sm leading-6">
              Ciao, sono Pierobot. Ti accompagno nel portfolio di Piero Sabino:
              posso presentarti i progetti, spiegarti lo stack tecnologico e
              aiutarti a trovare subito le informazioni più utili.
            </p>
          </div>
        </div>

        <div className="grid gap-2">
          <button
            type="button"
            onClick={onStart}
            className="rounded-xl bg-sky-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-sky-700 cursor-pointer"
          >
            Inizia la chat
          </button>

          <button
            type="button"
            onClick={onStart}
            className="rounded-xl border border-neutral-200 px-4 py-3 text-sm text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900 
            cursor-pointer"
          >
            Mostrami i progetti
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
        Assistente del portfolio, disponibile per guidarti tra progetti,
        competenze e contatti.
      </p>
    </div>
  );
}