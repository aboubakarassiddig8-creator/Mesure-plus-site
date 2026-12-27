"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { PlatformButtons } from "@/components/buttons";
import { AFFILIATE_PAUSED, referralCodeFrom } from "@/lib/content";
import { useLang } from "@/lib/i18n";

type CopyState = "idle" | "copied" | "failed";

// L'adresse ne change pas pendant la visite : rien à écouter.
const subscribeNothing = () => () => {};

/** Page du lien de parrainage. Le code vient de l'adresse (lu après le
 * chargement : la page est un fichier statique, le même pour tous les codes)
 * et s'affiche comme du texte. */
export function ReferralCard() {
  const { lang, setLang, t } = useLang();
  const r = t.referral;
  // null pendant la génération du fichier statique, puis le code de l'adresse.
  // Programme en pause : un code n'a plus d'effet, la page présente seulement l'appli.
  const urlCode = useSyncExternalStore(subscribeNothing, () => referralCodeFrom(window.location.search), () => null);
  const code = AFFILIATE_PAUSED ? null : urlCode;
  const [copy, setCopy] = useState<CopyState>("idle");

  async function copyCode() {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col gap-8 px-5 py-10 sm:px-8">
      <header className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/assets/logo.png" alt="" width={40} height={40} className="size-10 rounded-[11px]" />
          <span className="font-display text-2xl text-ink">Mesure Plus</span>
        </Link>
        <button
          type="button"
          onClick={() => setLang(lang === "fr" ? "en" : "fr")}
          className="rounded-full border border-ink/12 px-3 py-1.5 text-[0.8rem] font-bold text-ink"
          aria-label={t.nav.langLabel}
        >
          {lang === "fr" ? "EN" : "FR"}
        </button>
      </header>

      <section className="flex flex-col gap-4">
        <p className="text-sm font-bold tracking-wider text-blue-ink uppercase">{r.eyebrow}</p>
        <h1 className="type-h2 text-balance text-ink">{code ? r.title : r.titleNoCode}</h1>
        <p className="text-lg text-ink-2">{r.sub}</p>
      </section>

      {code && (
        <section className="flex flex-col gap-4 rounded-[22px] border-2 border-dashed border-blue-ink/50 bg-card p-6">
          <p className="text-sm font-semibold text-ink-2">{r.codeLabel}</p>
          <p className="font-mono text-4xl font-bold tracking-[0.12em] break-all text-ink select-all">{code}</p>
          <button
            type="button"
            onClick={() => void copyCode()}
            className="self-start rounded-full bg-blue px-5 py-2.5 font-semibold text-on-blue transition-colors hover:bg-blue-deep"
          >
            {copy === "copied" ? r.copied : r.copy}
          </button>
          {copy === "failed" && <p className="text-sm text-ink-2">{r.copyFailed}</p>}
        </section>
      )}

      <section className="flex flex-col gap-4">
        {code && (
          <>
            <h2 className="text-xl font-semibold text-ink">{r.howTitle}</h2>
            <ol className="flex list-decimal flex-col gap-2 pl-5 text-ink">
              {r.steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
          </>
        )}
        <PlatformButtons className="mt-2" />
        {code && <p className="text-sm text-ink-2">{r.note}</p>}
      </section>

      <Link href="/" className="text-blue-ink underline">{r.back}</Link>
    </main>
  );
}
