'use client';

import { MessageCircle, X } from 'lucide-react';

type Props = {
  isOpen: boolean;
  onClick: () => void;
};

export default function PierobotLauncher({ isOpen, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? 'Chiudi Pierobot' : 'Apri Pierobot'}
      className="fixed bottom-5 right-5 z-[100] flex h-14 w-14 items-center justify-center rounded-full bg-sky-600 text-white shadow-xl transition hover:scale-[1.03] hover:bg-sky-700 cursor-pointer"
    >
      {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
    </button>
  );
}