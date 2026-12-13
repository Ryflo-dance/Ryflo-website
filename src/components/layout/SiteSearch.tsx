"use client";

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { searchSite, searchSuggestions } from "@/content/search";
import { cn } from "@/lib/format";

/** Header search button + overlay. Opens with the button, "/" or Cmd/Ctrl+K. */
export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const reduce = useReducedMotion();
  const listId = useId();
  const results = useMemo(() => searchSite(query), [query]);
  // true only after hydration, so the portal never differs from the server HTML
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing =
        e.target instanceof HTMLElement &&
        /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if (
        (e.key === "k" && (e.metaKey || e.ctrlKey)) ||
        (e.key === "/" && !typing)
      ) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => input.current?.focus());
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") return close();
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[Math.min(active, results.length - 1)].href);
    }
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        aria-haspopup="dialog"
        className="grid h-11 w-11 place-items-center rounded-full text-wine transition hover:bg-wine/5"
      >
        <Search className="h-[21px] w-[21px]" strokeWidth={1.7} />
      </button>

      {/* Portal: the header's backdrop blur would otherwise trap this fixed overlay inside it. */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Search Ryflo"
                className="fixed inset-0 z-[80] flex items-start justify-center bg-wine/40 px-4 pt-[12vh] backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onMouseDown={(e) => e.target === e.currentTarget && close()}
                onKeyDown={onKeyDown}
              >
                <motion.div
                  className="w-full max-w-2xl overflow-hidden rounded-[2rem] bg-ivory shadow-[0_40px_100px_-30px_rgba(88,11,29,0.6)]"
                  initial={reduce ? false : { y: 24, scale: 0.97 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={reduce ? undefined : { y: 12, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                >
                  <div className="flex items-center gap-3 border-b border-wine/10 px-6">
                    <Search
                      className="h-5 w-5 shrink-0 text-wine/50"
                      aria-hidden
                    />
                    <input
                      ref={input}
                      type="search"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        setActive(0);
                      }}
                      placeholder="Search — try “record”, “classes” or “lilac”"
                      aria-label="Search"
                      role="combobox"
                      aria-expanded={results.length > 0}
                      aria-controls={listId}
                      aria-activedescendant={
                        results.length ? `${listId}-${active}` : undefined
                      }
                      autoComplete="off"
                      style={{ outline: "none" }}
                  className="h-16 w-full bg-transparent text-lg text-wine placeholder:text-wine/40 [&::-webkit-search-cancel-button]:hidden"
                    />
                    <button
                      type="button"
                      onClick={close}
                      aria-label="Close search"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-wine/5"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="max-h-[60vh] overflow-y-auto p-3">
                    {query.trim() === "" ? (
                      <div className="p-3">
                        <p className="eyebrow text-wine/50">Popular</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {searchSuggestions.map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => {
                                setQuery(s);
                                input.current?.focus();
                              }}
                              className="rounded-full border border-wine/20 px-4 py-2 text-sm text-wine transition hover:bg-wine hover:text-blush"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : results.length === 0 ? (
                      <p className="p-6 text-wine/70" role="status">
                        Nothing matches “{query}”. Try “record”, “classes”,
                        “book” or a tape colour.
                      </p>
                    ) : (
                      <ul id={listId} role="listbox" aria-label="Results">
                        {results.map((r, i) => (
                          <li
                            key={r.href + r.title}
                            id={`${listId}-${i}`}
                            role="option"
                            aria-selected={i === active}
                            onMouseEnter={() => setActive(i)}
                            onClick={() => go(r.href)}
                            className={cn(
                              "group flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3.5 transition",
                              i === active ? "bg-blush" : "hover:bg-blush/60",
                            )}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="eyebrow block text-[0.62rem] text-rose">
                                {r.group}
                              </span>
                              <span className="display mt-1 block text-xl">
                                {r.title}
                              </span>
                              <span className="mt-0.5 block truncate text-sm text-wine/65">
                                {r.description}
                              </span>
                            </span>
                            <ArrowRight
                              className={cn(
                                "h-4 w-4 shrink-0 text-wine transition",
                                i === active ? "opacity-100" : "opacity-0",
                              )}
                              aria-hidden
                            />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <p className="hidden border-t border-wine/10 px-6 py-3 text-xs text-wine/45 sm:block">
                    ↑ ↓ to move · Enter to open · Esc to close
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
