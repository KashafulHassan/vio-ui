import { type ReactNode, useState } from 'react';

export type Tab = { label: string; content: ReactNode };

export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') setActive((a) => (a + 1) % tabs.length);
    if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + tabs.length) % tabs.length);
  };

  return (
    <div>
      <div role="tablist" onKeyDown={onKey} className="flex gap-1 border-b border-plum/20 dark:border-mint/20">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-t-lg px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-mint ${
              i === active ? 'bg-mint text-plum' : 'text-fg hover:bg-mint-light'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="p-4 text-sm text-fg">{tabs[active].content}</div>
    </div>
  );
}