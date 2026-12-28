import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getAlternateLanguages, getLocalizedPath, isLocale, locales } from "@/dictionaries/i18n";
import { policies, type Policy,policyPaths, seller } from "@/dictionaries/policies";

type Props = { params: Promise<{ locale: string; policy: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => policyPaths.map((policy) => ({ locale, policy })));
}

async function resolvePolicy({ params }: Props) {
  const { locale, policy } = await params;
  if (!isLocale(locale) || !policyPaths.some((path) => path === policy)) notFound();
  return { locale, policy, content: policies[locale][policy as Policy] };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { content, locale, policy } = await resolvePolicy(props);
  const path = "/policies/" + policy;
  return {
    title: content.title,
    description: content.sections[0][1],
    alternates: { canonical: getLocalizedPath(locale, path), languages: getAlternateLanguages(path) },
  };
}

export default async function PolicyPage(props: Props) {
  const { locale, policy, content } = await resolvePolicy(props);
  const en = locale === "en";
  const home = getLocalizedPath(locale);
  const other = en ? "tr" : "en";
  return (
    <main className="mx-auto max-w-3xl px-5 pb-16 pt-6 sm:px-8">
      <header className="flex items-center justify-between gap-4 border-b pb-4">
        <Link href={home}>
          <Image alt="Artexo" src="/artexo-logo.png" width={140} height={56} priority />
        </Link>
        <Link href={getLocalizedPath(other, "/policies/" + policy)} hrefLang={other} className="underline underline-offset-4">
          {en ? "Türkçe" : "English"}
        </Link>
      </header>
      <article className="mt-8 space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{content.title}</h1>
        <section className="space-y-1 rounded-xl border bg-card p-5 text-sm leading-6">
          <h2 className="font-semibold">{en ? "Service provider" : "Hizmet sağlayıcı"}</h2>
          <p>{seller.name}</p>
          <p>{seller.address}</p>
          <a className="block underline underline-offset-4" href={"tel:" + seller.phone.replaceAll(" ", "")}>{seller.phone}</a>
          <a className="block underline underline-offset-4" href={"mailto:" + seller.email}>{seller.email}</a>
        </section>
        {content.sections.map(([heading, body]) => (
          <section key={heading} className="space-y-2">
            <h2 className="text-xl font-semibold">{heading}</h2>
            <p className="leading-7 text-muted-foreground">{body}</p>
          </section>
        ))}
      </article>
      <nav className="mt-10 flex flex-wrap gap-4 border-t pt-5 text-sm" aria-label={en ? "Policies" : "Koşullar"}>
        {policyPaths.map((key) => (
          <Link key={key} aria-current={key === policy ? "page" : undefined}
            className="underline underline-offset-4" href={getLocalizedPath(locale, "/policies/" + key)}>
            {policies[locale][key].title}
          </Link>
        ))}
      </nav>
    </main>
  );
}
