import { ChevronDown, type LucideIcon } from "lucide-react";
import { type KeyboardEvent, useEffect, useId, useRef } from "react";

export interface SubItem {
  href: string;
  name: string;
  description: string;
  icon: LucideIcon;
}

interface Props {
  href: string;
  name: string;
  /** What the arrow opens, for screen readers. */
  sectionsLabel: string;
  current: boolean;
  items: SubItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
}

function SubLinks({
  items,
  onSelect,
}: {
  items: SubItem[];
  onSelect: () => void;
}) {
  return items.map(({ href, name, description, icon: Icon }) => (
    <a key={href} className="gh-sublink" href={href} onClick={onSelect}>
      <span className="gh-icon" aria-hidden>
        <Icon size={18} />
      </span>
      <span>
        <span className="gh-subtitle">{name}</span>
        <span className="gh-desc">{description}</span>
      </span>
    </a>
  ));
}

/** A page's link with its sections in a panel: hover opens it, or the arrow. */
export function Dropdown({
  href,
  name,
  sectionsLabel,
  current,
  items,
  open,
  setOpen,
}: Props) {
  const panelId = useId();
  const arrow = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const pointer = useRef("");
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Escape" || !open) return;
    setOpen(false);
    arrow.current?.focus();
  };

  return (
    <div
      className="gh-item"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(timer.current);
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        timer.current = window.setTimeout(() => setOpen(false), 120);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <div className="gh-trigger" data-active={current || open}>
        <a
          href={href}
          aria-current={current ? "page" : undefined}
          onClick={() => setOpen(false)}
        >
          {name}
        </a>
        <button
          ref={arrow}
          type="button"
          aria-label={sectionsLabel}
          aria-expanded={open}
          aria-controls={panelId}
          onPointerDown={(e) => {
            pointer.current = e.pointerType;
          }}
          onClick={(e) => {
            // The mouse has already opened it by hovering; touch and keyboard toggle.
            const byMouse = e.detail > 0 && pointer.current === "mouse";
            setOpen(byMouse || !open);
          }}
        >
          <ChevronDown size={14} aria-hidden />
        </button>
      </div>
      <div id={panelId} className="gh-dropdown" data-open={open}>
        <div className="gh-panel">
          <SubLinks items={items} onSelect={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}

/** The same in the phone menu, where the sections open below the page's link. */
export function MobileGroup({
  href,
  name,
  sectionsLabel,
  current,
  items,
  open,
  setOpen,
  onSelect,
}: Props & { onSelect: () => void }) {
  const panelId = useId();
  return (
    <div>
      <div className="gh-mobile-row">
        <a
          href={href}
          aria-current={current ? "page" : undefined}
          onClick={onSelect}
        >
          {name}
        </a>
        <button
          type="button"
          aria-label={sectionsLabel}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(!open)}
        >
          <ChevronDown size={18} aria-hidden />
        </button>
      </div>
      <div id={panelId} hidden={!open}>
        <SubLinks items={items} onSelect={onSelect} />
      </div>
    </div>
  );
}
