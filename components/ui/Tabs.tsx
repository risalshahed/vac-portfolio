"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type TabItem = {
  /** id of the tab button. */
  id: string;
  /** id of the panel it controls. */
  panelId: string;
  label: string;
  /** Small prefix before the label, e.g. "#3". */
  prefix?: string;
};

type TabsProps = {
  /** Accessible name for the tab list. */
  label: string;
  tabs: TabItem[];
  /** Server-rendered panel content, same order as tabs. */
  panels: ReactNode[];
  defaultIndex?: number;
  className?: string;
};

// WAI-ARIA tabs: roving tabindex, Left/Right/Home/End move and select.
const Tabs = ({
  label,
  tabs,
  panels,
  defaultIndex = 0,
  className,
}: TabsProps) => {
  const [active, setActive] = useState(
    defaultIndex >= 0 && defaultIndex < tabs.length ? defaultIndex : 0,
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={className}>
      {/* Scrolls sideways on small screens instead of wrapping. */}
      <div className="-mx-4 overflow-x-auto px-4 pt-1 pb-3 sm:mx-0 sm:px-1">
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="flex w-max min-w-full gap-2"
        >
          {tabs.map((tab, index) => {
            const selected = index === active;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={tab.panelId}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none",
                  selected
                    ? "border-navy bg-navy text-white"
                    : "border-navy/15 bg-white text-navy hover:border-primary/60",
                )}
              >
                {tab.prefix && (
                  <span className={selected ? "text-white/70" : "text-navy/60"}>
                    {tab.prefix}
                  </span>
                )}
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.panelId}
          id={tab.panelId}
          role="tabpanel"
          aria-labelledby={tab.id}
          tabIndex={0}
          hidden={index !== active}
          className="mt-4 rounded-xl"
        >
          {panels[index]}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
