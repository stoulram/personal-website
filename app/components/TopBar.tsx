"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6L6 18" />
        </>
      ) : (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </>
      )}
    </svg>
  );
}

export function TopBar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-black/40">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-3">
        <Link
          href="/"
          className="font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          onClick={() => setOpen(false)}
        >
          stoulram
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-3 md:flex">
          <nav className="flex items-center gap-1 text-sm">
            <Link
              href="/"
              className="rounded-xl px-3 py-2 text-zinc-700 transition hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              Home
            </Link>
            <a
              href="http://35.237.138.202/index.php/Main_Page"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl px-3 py-2 text-zinc-700 transition hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              Blogs
            </a>
            <Link
              href="/pictures"
              className="rounded-xl px-3 py-2 text-zinc-700 transition hover:bg-black/5 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              Pictures
            </Link>
          </nav>
          <ThemeToggle />
        </div>

        {/* Mobile nav */}
        <div className="relative flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-xl border border-black/10 bg-white/60 p-2 text-zinc-800 shadow-sm backdrop-blur transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-zinc-100 dark:hover:bg-white/15"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <HamburgerIcon open={open} />
          </button>

          {open ? (
            <>
              <button
                type="button"
                className="fixed inset-0 z-40 cursor-default"
                aria-label="Close menu backdrop"
                onClick={() => setOpen(false)}
              />
              <div
                id="mobile-menu"
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-56 rounded-2xl border border-black/10 bg-white p-2 shadow-lg dark:border-white/15 dark:bg-zinc-950"
              >
                <nav className="grid gap-1 text-sm">
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-zinc-800 transition hover:bg-black/5 dark:text-zinc-100 dark:hover:bg-white/10"
                  >
                    Home
                  </Link>
                  <a
                    href="http://35.237.138.202/index.php/Main_Page"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-zinc-800 transition hover:bg-black/5 dark:text-zinc-100 dark:hover:bg-white/10"
                  >
                    Blogs
                  </a>
                  <Link
                    href="/pictures"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-2 text-zinc-800 transition hover:bg-black/5 dark:text-zinc-100 dark:hover:bg-white/10"
                  >
                    Pictures
                  </Link>
                </nav>
                <div className="my-2 h-px bg-black/10 dark:bg-white/10" />
                <div className="px-1 pb-1">
                  <ThemeToggle />
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}

