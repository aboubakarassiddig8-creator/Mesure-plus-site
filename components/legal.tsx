"use client";

import Image from "next/image";
import Link from "next/link";
import { LEGAL_DRAFT, PRIVACY_PATH, TERMS_PATH, TODO_PATTERN, legal, type LegalBlock } from "@/lib/legal";
import { useLang } from "@/lib/i18n";

type LegalKind = "privacy" | "terms";

/** Paragraph text with the « [À COMPLÉTER : …] » markers highlighted. */
function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(TODO_PATTERN).map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="rounded-[4px] bg-orange-soft px-1 font-semibold text-orange">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === "string") {
    return (
      <p className="text-pretty text-ink-2">
        <Marked text={block} />
      </p>
    );
  }
  return (
    <ul className="flex list-disc flex-col gap-2 pl-5 text-ink-2 marker:text-blue-ink">
      {block.map((item) => (
        <li key={item} className="text-pretty">
          <Marked text={item} />
        </li>
      ))}
    </ul>
  );
}

/** Page « Politique de confidentialité » ou « Conditions d'utilisation ». */
export function LegalPage({ kind }: { kind: LegalKind }) {
  const { lang, setLang } = useLang();
  const l = legal[lang];
  const doc = l[kind];
  const other = kind === "privacy" ? { href: TERMS_PATH, label: l.ui.seeAlsoTerms } : { href: PRIVACY_PATH, label: l.ui.seeAlsoPrivacy };

  return (
    <>
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-5 py-10 sm:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/assets/logo.png" alt="" width={40} height={40} className="size-10 rounded-[11px]" />
            <span className="font-display text-2xl text-ink">Mesure Plus</span>
          </Link>
          <button
            type="button"
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="rounded-full border border-ink/12 px-3 py-1.5 text-[0.8rem] font-bold text-ink"
            aria-label={l.ui.langLabel}
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
        </header>

        {LEGAL_DRAFT && (
          <p role="note" className="rounded-[14px] border-2 border-dashed border-orange bg-orange-soft px-4 py-3 font-semibold text-orange">
            {l.ui.draftBanner}
          </p>
        )}

        <section className="flex flex-col gap-3">
          <p className="text-sm font-bold tracking-wider text-blue-ink uppercase">{doc.version}</p>
          <h1 className="type-h2 text-balance text-ink">{doc.title}</h1>
          {doc.intro.map((p) => (
            <p key={p} className="type-lead text-pretty text-ink-2">
              <Marked text={p} />
            </p>
          ))}
        </section>

        <nav aria-label={l.ui.contents} className="rounded-[22px] border border-line bg-card p-6">
          <p className="text-sm font-bold tracking-wider text-ink-2 uppercase">{l.ui.contents}</p>
          <ol className="mt-3 flex list-decimal flex-col gap-1.5 pl-5 text-ink">
            {doc.sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#s${i + 1}`} className="hover:text-blue-ink hover:underline">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {doc.sections.map((s, i) => (
          <section key={s.title} id={`s${i + 1}`} className="flex flex-col gap-3">
            <h2 className="type-h3 text-ink">
              {i + 1}. {s.title}
            </h2>
            {s.blocks.map((b, j) => (
              <Block key={j} block={b} />
            ))}
          </section>
        ))}

        <Link href={other.href} className="text-blue-ink underline">
          {other.label}
        </Link>
      </main>
      <LegalFooter />
    </>
  );
}

/** Small footer for pages other than the home page: home, privacy, terms. */
export function LegalFooter() {
  const { lang } = useLang();
  const ui = legal[lang].ui;
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-6 text-sm text-ink-2 sm:px-8">
        <Link href="/" className="hover:text-ink hover:underline">
          {ui.back}
        </Link>
        <Link href={PRIVACY_PATH} className="hover:text-ink hover:underline">
          {ui.privacy}
        </Link>
        <Link href={TERMS_PATH} className="hover:text-ink hover:underline">
          {ui.terms}
        </Link>
        <span className="ml-auto opacity-75">{ui.copyright}</span>
      </div>
    </footer>
  );
}
