"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type GrubMenuProps = {
  items: readonly {
    slug: string;
    label: string;
    title?: string;
    href?: string;
    view?: string;
    bootLines?: readonly string[];
    nanoTitle?: string;
  }[];
  header: string;
  currentSlug?: string;
  body?: React.ReactNode;
  hideHelp?: boolean;
  basePath?: string;
  escapeHref?: string;
};

export function GrubMenu({
  items,
  header,
  currentSlug,
  body,
  hideHelp = false,
  basePath = "",
  escapeHref = "/",
}: GrubMenuProps) {
  const router = useRouter();
  const pathname = usePathname();
  const initialIndex = useMemo(() => {
    if (!currentSlug) {
      return 0;
    }

    const found = items.findIndex((item) => item.slug === currentSlug);
    return found === -1 ? 0 : found;
  }, [currentSlug, items]);

  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [booted, setBooted] = useState(false);
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);

  useEffect(() => {
    setSelectedIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooted(true), 280);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    setPendingSlug(null);
  }, [pathname]);

  const buildHref = useCallback(
    (slug: string) => {
      const item = items.find((entry) => entry.slug === slug);
      if (item?.href) {
        return item.href;
      }

      return basePath ? `/${basePath}/${slug}` : `/${slug}`;
    },
    [basePath, items],
  );

  const startTransition = useCallback(
    (slug: string) => {
      if (pendingSlug) {
        return;
      }

      setPendingSlug(slug);
      window.setTimeout(() => {
        router.push(buildHref(slug));
      }, 760);
    },
    [buildHref, pendingSlug, router],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (pendingSlug) {
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((current) => (current + 1) % items.length);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((current) => (current - 1 + items.length) % items.length);
      }

      if (event.key === "Enter") {
        event.preventDefault();
        startTransition(items[selectedIndex].slug);
      }

      if (event.key === "Escape" && pathname !== escapeHref) {
        event.preventDefault();
        router.push(escapeHref);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [escapeHref, items, pathname, pendingSlug, router, selectedIndex, startTransition]);

  const pendingItem = pendingSlug
    ? items.find((item) => item.slug === pendingSlug)
    : undefined;

  const isRootMenu = !currentSlug && !basePath;

  const transitionLines = pendingItem
    ? pendingItem.view === "bootlog"
      ? pendingItem.bootLines ?? []
      : [
          `Loading ${pendingItem.nanoTitle}...`,
          "Reading boot profile configuration...",
          "Applying terminal view settings...",
          `Opening ${pendingItem.title}...`,
        ]
    : [];

  return (
    <main className={`grub-page ${booted ? "booted" : "booting"} ${isRootMenu ? "root-menu-page" : ""}`}>
      <div className={`grub-screen ${isRootMenu ? "root-menu-screen" : ""}`}>
        <p className="grub-title">{header}</p>

        <div className={`grub-menu ${isRootMenu ? "root-grub-menu" : ""}`}>
          {items.map((item, index) => {
            const selected = index === selectedIndex;

            return (
              <Link
                key={item.slug}
                href={buildHref(item.slug)}
                className={`grub-option ${selected ? "selected" : ""}`}
                onMouseEnter={() => setSelectedIndex(index)}
                onClick={(event) => {
                  event.preventDefault();
                  startTransition(item.slug);
                }}
              >
                {selected ? "*" : ""}
                {item.label}
              </Link>
            );
          })}
        </div>

        {body ? body : null}

        {hideHelp ? null : (
          <div className={`grub-help ${isRootMenu ? "root-grub-help" : ""}`}>
            <p>Use the ↑ and ↓ keys to select which entry is highlighted.</p>
            {isRootMenu ? (
              <p>
                Press enter to boot the selected OS, {"'e'"} to edit the commands
                before booting or {"'c'"} for a command-line.
              </p>
            ) : (
              <p>
                Press enter to open the selected section, or click an entry directly.
                <span className="cursor" aria-hidden="true">_</span>
              </p>
            )}
          </div>
        )}
      </div>

      {pendingItem ? (
        <div className="transition-overlay" aria-hidden="true">
          <div className="transition-screen">
            {transitionLines.map((line, index) => (
              <p key={`${pendingItem.slug}-transition-${index}`}>{line}</p>
            ))}
          </div>
        </div>
      ) : null}
    </main>
  );
}
