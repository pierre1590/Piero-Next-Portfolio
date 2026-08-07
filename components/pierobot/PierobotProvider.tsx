'use client';

import { useState } from 'react';
import PierobotLauncher from './PierobotLauncher';
import PierobotWelcome from './PierobotWelcome';
import PierobotChatPanel from './PierobotChatPanel';

export default function PierobotProvider() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  return (
    <>
      <PierobotLauncher
        isOpen={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      />

      {isOpen && (
        <div className="fixed bottom-24 right-5 z-[99] h-[640px] w-[380px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950">
          {!hasStarted ? (
            <PierobotWelcome onStart={() => setHasStarted(true)} />
          ) : (
            <PierobotChatPanel />
          )}
        </div>
      )}
    </>
  );
}