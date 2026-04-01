"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { menuItems, rootMenuItems } from "../content";

function isBootableItem(item: (typeof rootMenuItems)[number]): item is Extract<(typeof rootMenuItems)[number], { slug: string }> {
  return "slug" in item;
}

function isBiosContentItem(
  item: {
    label: string;
    slug?: string;
  },
): item is { label: string; slug: string } {
  return "slug" in item;
}

const biosHelpBySlug: Record<string, string[]> = {
  experience: [
    "SRE + DevOps profile.",
    "2-3 years across reliability",
    "automation, and production ops.",
  ],
  projects: [
    "Config-Spectator, Nginx log parsing,",
    "observability pipelines, and",
    "internal automation tooling.",
  ],
  "general-details": [
    "Education, technical skills,",
    "activities, and core background",
    "loaded in this section.",
  ],
};

const biosHelpByLabel: Record<string, string[]> = {
  "+Removable Devices": [
    "Keys used to view or",
    "configure devices:",
    "<Enter> expands or",
    "collapses devices.",
  ],
  "+Hard Drive": [
    "Primary boot device list.",
    "Use + and - to move",
    "the device up or down.",
  ],
  "CD-ROM Drive": [
    "Optical boot target.",
    "Selectable from the",
    "boot priority list.",
  ],
  "Network boot from AMD Am79C970A": [
    "PXE network boot path.",
    "Used when local media",
    "is not selected first.",
  ],
};

export function RootGrubMenu() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);
  const [biosOpen, setBiosOpen] = useState(false);
  const [biosSplashMode, setBiosSplashMode] = useState<"menu" | "bios" | null>("menu");
  const [biosSelectedIndex, setBiosSelectedIndex] = useState(0);
  const [visibleBootLines, setVisibleBootLines] = useState(0);
  const tabPresses = useRef<number[]>([]);
  const biosItems = [menuItems[0], menuItems[1], menuItems[2]] as const;
  const biosMenuItems = [
    { label: "+Removable Devices" },
    { label: "+Hard Drive" },
    { label: "CD-ROM Drive" },
    { label: "Network boot from AMD Am79C970A" },
    { label: "+Experience", slug: biosItems[0].slug },
    { label: "+Projects", slug: biosItems[1].slug },
    { label: "+More About", slug: biosItems[2].slug },
  ] as const;

  const startTransition = useCallback(
    (slug: string) => {
      if (pendingSlug || biosOpen || biosSplashMode) {
        return;
      }

      setVisibleBootLines(0);
      setPendingSlug(slug);
    },
    [biosOpen, biosSplashMode, pendingSlug],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Tab" || event.key === "F2") {
        event.preventDefault();
        const now = Date.now();
        tabPresses.current = [...tabPresses.current.filter((time) => now - time < 1200), now];

        const requiredPresses = event.key === "F2" ? 5 : 3;

        if (tabPresses.current.length >= requiredPresses) {
          setVisibleBootLines(0);
          setPendingSlug(null);
          setBiosSelectedIndex(0);
          if (event.key === "F2") {
            setBiosSplashMode("bios");
          } else {
            setBiosOpen(true);
          }
          tabPresses.current = [];
        }
        return;
      }

      if (biosSplashMode) {
        if (event.key === "Escape") {
          event.preventDefault();
          setBiosSplashMode(null);
        }
        return;
      }

      if (biosOpen) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setBiosSelectedIndex((current) => (current + 1) % biosMenuItems.length);
        }

        if (event.key === "ArrowUp") {
          event.preventDefault();
          setBiosSelectedIndex((current) => (current - 1 + biosMenuItems.length) % biosMenuItems.length);
        }

        if (event.key === "Escape") {
          event.preventDefault();
          setBiosOpen(false);
        }
        return;
      }

      if (pendingSlug) {
        if (event.key === "Escape") {
          event.preventDefault();
          setVisibleBootLines(0);
          setPendingSlug(null);
        }
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((current) => (current + 1) % rootMenuItems.length);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((current) => (current - 1 + rootMenuItems.length) % rootMenuItems.length);
      }

      if (event.key === "Enter") {
        event.preventDefault();
        const selectedItem = rootMenuItems[selectedIndex];
        if (isBootableItem(selectedItem)) {
          startTransition(selectedItem.slug);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [biosMenuItems.length, biosOpen, biosSplashMode, pendingSlug, selectedIndex, startTransition]);

  const pendingItem = pendingSlug
    ? menuItems.find((item) => item.slug === pendingSlug)
    : undefined;
  const selectedBiosItem = biosMenuItems[biosSelectedIndex];
  const biosContentItem = isBiosContentItem(selectedBiosItem)
    ? menuItems.find((item) => item.slug === selectedBiosItem.slug)
    : undefined;
  const biosHelpLines = biosContentItem
    ? biosHelpBySlug[biosContentItem.slug] ?? biosContentItem.body.slice(0, 3)
    : biosHelpByLabel[selectedBiosItem.label] ?? ["Boot menu item.", "Use arrow keys to", "change selection."];

  useEffect(() => {
    if (!pendingItem) {
      return;
    }
    const intervalId = window.setInterval(() => {
      setVisibleBootLines((current) => {
        if (current >= pendingItem.bootLines.length) {
          window.clearInterval(intervalId);
          return current;
        }

        return current + 1;
      });
    }, 45);

    return () => window.clearInterval(intervalId);
  }, [pendingItem]);

  useEffect(() => {
    if (!biosSplashMode) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (biosSplashMode === "bios") {
        setBiosOpen(true);
      }
      setBiosSplashMode(null);
    }, 1800);

    return () => window.clearTimeout(timeoutId);
  }, [biosSplashMode]);

  return (
    <main className="root-only-page">
      <div className="root-only-screen">
        <p className="root-only-title">GRUB version 2.06</p>

        <div className="root-only-box">
          <div className="root-only-options">
            {rootMenuItems.map((item, index) => {
              const selected = index === selectedIndex;
              const className = `root-only-option ${selected ? "selected" : ""} ${isBootableItem(item) ? "" : "static"}`.trim();
              const href = isBootableItem(item) ? `/${item.slug}` : "#";

              return (
                <Link
                  key={`${item.label}-${index}`}
                  href={href}
                  className={className}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onClick={(event) => {
                    event.preventDefault();
                    if (isBootableItem(item)) {
                      startTransition(item.slug);
                    }
                  }}
                >
                  <span className="root-only-marker" aria-hidden="true">
                    {selected ? "*" : ""}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="root-only-help">
          <p>Use the ↑ and ↓ keys to select which entry is highlighted.</p>
          <p>Press enter to boot the selected OS, {"'e'"} to edit the commands</p>
          <p>before booting or {"'c'"} for a command-line. ESC to return previous</p>
          <p>menu.</p>
        </div>
      </div>

      {pendingItem ? (
        <div className="transition-overlay">
          <div className="transition-screen">
            {pendingItem.bootLines.slice(0, visibleBootLines).map((line, index) => {
              const hasOk = line.startsWith("[ OK ]");
              const detail = hasOk ? line.replace("[ OK ]", "").trimStart() : line;

              return (
                <p key={`${pendingItem.slug}-transition-${index}`}>
                  {hasOk ? <span className="transition-status">[ OK ]</span> : null}
                  {hasOk ? ` ${detail}` : line}
                </p>
              );
            })}
            {visibleBootLines >= pendingItem.bootLines.length ? (
              <button
                type="button"
                className="transition-back"
                onClick={() => {
                  setVisibleBootLines(0);
                  setPendingSlug(null);
                }}
              >
                ESC to return to GRUB menu
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {biosOpen ? (
        <div className="bios-overlay">
          <div className="bios-screen">
            <div className="bios-topbar">
              <span className="bios-tab">Main</span>
              <span className="bios-tab">Advanced</span>
              <span className="bios-tab">Security</span>
              <span className="bios-tab selected">Boot</span>
              <span className="bios-tab">Exit</span>
            </div>

            <div className="bios-body">
              <div className="bios-left">
                <div className="bios-menu">
                  {biosMenuItems.map((item, index) => {
                    const biosSelected = index === biosSelectedIndex;
                    return (
                      <div
                        key={item.label}
                        className={`bios-menu-item ${biosSelected ? "selected" : ""}`}
                      >
                        <span>{item.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bios-right">
                <div className="bios-help-title">Item Specific Help</div>
                <div className="bios-help-body">
                  {biosHelpLines.map((line, index) => (
                    <p key={`${selectedBiosItem.label}-bios-help-${index}`}>{line}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="bios-footer">
              <span>F1 Help</span>
              <span>↑↓ Select Item</span>
              <span>-/+ Change Values</span>
              <span>F9 Setup Defaults</span>
              <span>Esc Exit</span>
              <span>←→ Select Menu</span>
              <span>Enter Select ▸ Sub-Menu</span>
              <span>F10 Save and Exit</span>
            </div>
          </div>
        </div>
      ) : null}

      {biosSplashMode ? (
        <div className="oem-splash-overlay">
          <div className="oem-splash-screen">
            <div className="oem-logo-ring">
              <span className="oem-logo-text">DELL</span>
            </div>
            <p className="oem-splash-caption">Entering BIOS Setup...</p>
            <div className="oem-progress">
              <span className="oem-progress-bar" />
            </div>
            <p className="oem-splash-hint">F2 detected. Loading firmware interface.</p>
          </div>
        </div>
      ) : null}
    </main>
  );
}
