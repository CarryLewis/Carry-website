"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/i18n";

/** Only repository-owned, build-time HTML is rendered here. */
export default function LabwiseArticle({ markup, css, locale }: { markup: string; css: string; locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const controller = new AbortController();
    const { signal } = controller;
    const buttons = [...root.querySelectorAll<HTMLButtonElement>("[data-screen]")];
    const image = root.querySelector<HTMLImageElement>("[data-current-image]")!;
    const title = root.querySelector<HTMLElement>("[data-screen-title]")!;
    const copy = root.querySelector<HTMLElement>("[data-screen-copy]")!;
    const opener = root.querySelector<HTMLButtonElement>("[data-zoom]")!;
    const dialog = root.querySelector<HTMLDialogElement>("dialog")!;
    const show = (button: HTMLButtonElement, hash = true) => {
      buttons.forEach(b => { b.setAttribute("aria-selected", String(b === button)); b.tabIndex = b === button ? 0 : -1; });
      image.src = button.dataset.image!;
      image.alt = button.dataset.alt!;
      image.width = Number(button.dataset.width);
      image.height = Number(button.dataset.height);
      root.querySelector('[role="tabpanel"]')!.setAttribute("aria-labelledby", button.id);
      title.textContent = button.dataset.title!;
      copy.textContent = button.dataset.copy!;
      opener.setAttribute("aria-label", button.dataset.zoomLabel!);
      if (hash) history.replaceState(history.state, "", `#${button.dataset.screen}`);
    };
    buttons.forEach((button, i) => {
      button.addEventListener("click", () => show(button), { signal });
      button.addEventListener("keydown", event => {
        let next: number;
        if (event.key === "ArrowRight") next = (i + 1) % buttons.length;
        else if (event.key === "ArrowLeft") next = (i - 1 + buttons.length) % buttons.length;
        else if (event.key === "Home") next = 0;
        else if (event.key === "End") next = buttons.length - 1;
        else return;
        event.preventDefault(); show(buttons[next]); buttons[next].focus();
      }, { signal });
    });
    const fromHash = () => { const button = buttons.find(b => b.dataset.screen === location.hash.slice(1)); if (button) show(button, false); };
    fromHash();
    window.addEventListener("hashchange", fromHash, { signal });
    opener.addEventListener("click", () => {
      const full = dialog.querySelector("img")!;
      full.src = image.src; full.alt = image.alt;
      dialog.querySelector("[data-dialog-title]")!.textContent = title.textContent;
      dialog.showModal();
    }, { signal });
    dialog.querySelector("button")!.addEventListener("click", () => dialog.close(), { signal });
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); }, { signal });
    dialog.addEventListener("close", () => opener.focus(), { signal });
    return () => { controller.abort(); if (dialog.open) dialog.close(); };
  }, [markup]);

  return <article ref={ref} className="labwise-article" lang={locale === "en" ? "en" : "zh-CN"} aria-label={locale === "en" ? "Labwise product overview" : "Labwise 产品介绍"}>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <div dangerouslySetInnerHTML={{ __html: markup }} />
  </article>;
}

