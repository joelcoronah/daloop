"use client";

import { useEffect } from "react";

const OFFSET = "calc(4.25rem + env(safe-area-inset-bottom))";

function liftNode(node: HTMLElement) {
  if (node.dataset.daloopLifted === "1") return;
  let fixed: HTMLElement | null = node;
  while (fixed && fixed !== document.body) {
    if (getComputedStyle(fixed).position === "fixed") break;
    fixed = fixed.parentElement;
  }
  if (!fixed || fixed === document.body) return;
  fixed.dataset.daloopLifted = "1";
  fixed.style.setProperty("bottom", OFFSET, "important");
  fixed.style.setProperty("z-index", "25");
}

function matchesBadge(node: HTMLElement) {
  const label = `${node.getAttribute("href") ?? ""} ${node.getAttribute("src") ?? ""} ${node.getAttribute("title") ?? ""} ${node.getAttribute("aria-label") ?? ""} ${node.id} ${typeof node.className === "string" ? node.className : ""}`;
  if (/netlify/i.test(label)) return true;
  const text = node.textContent ?? "";
  return text.length < 80 && /powered by netlify/i.test(text);
}

/** El sello lo inyecta Netlify fuera del repo. En el celular lo sube por encima de la barra. */
export function NetlifyBadgeLift() {
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    function scan(root: ParentNode) {
      if (!media.matches) return;
      const nodes = root.querySelectorAll(
        "a[href*='netlify' i], iframe[src*='netlify' i], iframe[title*='Netlify' i], [id*='netlify' i], [class*='netlify' i]",
      );
      for (const node of nodes) {
        if (node instanceof HTMLElement && matchesBadge(node)) liftNode(node);
      }
      for (const child of document.body.children) {
        if (child instanceof HTMLElement && matchesBadge(child)) liftNode(child);
      }
    }

    scan(document.body);
    let frame = 0;
    const observer = new MutationObserver(() => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        scan(document.body);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    media.addEventListener("change", () => scan(document.body));
    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
