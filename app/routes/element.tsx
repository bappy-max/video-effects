import { ArrowLeftIcon, ChevronDownIcon } from "@heroicons/react/16/solid";
import {
  ELEMENT_PAYLOAD_MIME_TYPE,
  serializeElementPayloadForHtml,
} from "@remotion/studio-protocol";
import { useEffect, useState } from "react";
import {
  Link,
  useOutletContext,
  useParams,
  type MetaFunction,
} from "react-router";
import { catalog, CATEGORIE_SOUS_TITRES } from "../../lib/element-payload";
import { getFicheBody, markdownToHtml } from "../../lib/fiche";
import { ElementPreview } from "../components/element-preview";
import { StudioActions } from "../components/studio-actions";
import { absoluteUrl, withBase } from "../../lib/base";

export const meta: MetaFunction = ({ params }) => {
  const entry = catalog.find(
    ({ definition }) => definition.slug === params.slug,
  );

  return [
    {
      title: `${entry?.definition.displayName ?? "Effet introuvable"} — Video Effects`,
    },
    {
      name: "description",
      content:
        entry?.definition.description ?? "Parcourir la bibliothèque d'effets.",
    },
    ...(entry
      ? [
          {
            tagName: "link" as const,
            rel: "alternate",
            type: "text/markdown",
            href: withBase(`elements/${entry.definition.slug}.md`),
            title: `${entry.definition.displayName} en Markdown`,
          },
        ]
      : []),
  ];
};

export default function ElementPage() {
  const { slug } = useParams();
  const { search } = useOutletContext<{ search: string }>();
  const [copyStatus, setCopyStatus] = useState("");
  const [commandStatus, setCommandStatus] = useState("");
  // L'adresse du site n'est connue que dans le navigateur.
  const [pageUrl, setPageUrl] = useState<string | null>(null);
  useEffect(() => setPageUrl(absoluteUrl(`elements/${slug}`)), [slug]);
  const entry = catalog.find(({ definition }) => definition.slug === slug);

  if (!entry) {
    return (
      <main id="main" className="py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-balance">
          Effet introuvable
        </h1>
        <p className="mt-4 text-base text-pretty text-muted">
          Choisis un autre effet dans la bibliothèque.
        </p>
        <p className="mt-6 text-base sm:text-sm">
          <Link
            className="underline underline-offset-4 hover:text-accent"
            to={{ pathname: "/", search }}
          >
            Retour à la bibliothèque
          </Link>
        </p>
      </main>
    );
  }

  const { definition, sourceCode } = entry;
  const installCommand = `npx remotion elements use ${pageUrl ?? `<adresse-du-site>/elements/${definition.slug}`} --composition <id-de-ta-composition> --yes`;
  const ficheHtml = markdownToHtml(
    getFicheBody(definition.slug).replace(/^# .*\n/, ""),
  );

  return (
    <main id="main" className="min-w-0 pt-8 pb-12">
      <div className="text-base sm:text-sm">
        <Link
          className="inline-flex min-h-12 items-center gap-2 text-muted hover:text-ink sm:min-h-9"
          to={{
            pathname:
              definition.category === CATEGORIE_SOUS_TITRES ? "/captions" : "/",
            search,
          }}
        >
          <ArrowLeftIcon className="size-4 shrink-0 fill-current" />
          {definition.category === CATEGORIE_SOUS_TITRES
            ? "Tous les sous-titres"
            : "Tous les effets"}
        </Link>
      </div>
      <div className="pt-6 pb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {definition.displayName}
        </h1>
        <p className="mt-3 max-w-[56ch] text-base text-pretty text-muted">
          {definition.description}
        </p>
        <ul role="list" className="mt-4 flex flex-wrap gap-1.5">
          {definition.tags.map((tag) => (
            <li key={tag}>
              <Link
                to={{ pathname: "/", search: `?q=${encodeURIComponent(tag)}` }}
                className="rounded-full bg-neutral-100 px-2 py-0.5 text-sm text-muted hover:bg-neutral-200 hover:text-ink"
              >
                #{tag}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div
        className={`grid grid-cols-1 items-start gap-6 ${definition.height > definition.width ? "sm:grid-cols-[minmax(0,26rem)_18rem]" : "lg:grid-cols-[minmax(0,1fr)_18rem]"}`}
      >
        <div
          style={{
            // Un aperçu vertical reste à une hauteur raisonnable.
            maxWidth:
              definition.height > definition.width ? "26rem" : undefined,
          }}
          className={`min-w-0 overflow-hidden rounded-[min(1vw,8px)] outline-1 -outline-offset-1 outline-black/5 ${definition.previewBackground === "transparent" ? "transparency-grid" : ""}`}
        >
          <ElementPreview key={slug} definition={definition} />
        </div>
        <aside aria-label="Détails de l'effet" className="min-w-0">
          <StudioActions key={slug} entry={entry} variant="default" />
          <script
            type={ELEMENT_PAYLOAD_MIME_TYPE}
            dangerouslySetInnerHTML={{
              __html: serializeElementPayloadForHtml(entry.payload),
            }}
          />
          <dl className="mt-6 text-base sm:text-sm [&>div]:flex [&>div]:justify-between [&>div]:gap-4 [&>div]:py-3 [&>div:first-child]:pt-0 [&>div:last-child]:pb-0 [&_dt]:font-medium [&_dd]:text-right [&_dd]:text-muted">
            <div>
              <dt>Catégorie</dt>
              <dd>{definition.category}</dd>
            </div>
            <div>
              <dt>Durée</dt>
              <dd className="tabular-nums">
                {(definition.durationInFrames / definition.fps).toLocaleString(
                  "fr-FR",
                )}{" "}
                s · {definition.fps} fps
              </dd>
            </div>
            <div>
              <dt>Dimensions</dt>
              <dd className="tabular-nums">
                {definition.dimensions
                  ? `${definition.dimensions.width} × ${definition.dimensions.height}`
                  : "Plein cadre"}
              </dd>
            </div>
            <div>
              <dt>Loopable</dt>
              <dd>{definition.loopable ? "Oui" : "Non"}</dd>
            </div>
          </dl>
        </aside>
      </div>
      <section aria-label="Installation" className="mt-10">
        <h2 className="text-lg font-semibold">Installation</h2>
        <p className="mt-2 text-base text-muted sm:text-sm">
          Dans un projet Remotion, remplace{" "}
          <code>&lt;id-de-ta-composition&gt;</code> par l&apos;identifiant de ta
          composition :
        </p>
        <div className="mt-3 flex flex-wrap items-start gap-3">
          <pre className="min-w-0 flex-1 overflow-x-auto rounded-md bg-neutral-950 p-4 text-sm text-neutral-100">
            <code>{installCommand}</code>
          </pre>
          <button
            className="inline-flex h-9 shrink-0 items-center rounded-md border border-neutral-950/15 px-3 text-sm font-medium hover:bg-neutral-50"
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(installCommand);
                setCommandStatus("Commande copiée.");
              } catch {
                setCommandStatus("Copie impossible : sélectionne la commande.");
              }
            }}
          >
            Copier
          </button>
        </div>
        <p role="status" className="mt-2 text-sm text-muted empty:hidden">
          {commandStatus}
        </p>
      </section>
      <section
        aria-label="Fiche de l'effet"
        className="mt-10 max-w-3xl text-base sm:text-sm [&_code]:rounded [&_code]:bg-neutral-100 [&_code]:px-1 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:my-3 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-md [&_pre]:bg-neutral-950 [&_pre]:p-4 [&_pre]:text-neutral-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_table]:w-full [&_td]:border-t [&_td]:border-neutral-950/10 [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top [&_th]:py-2 [&_th]:pr-3 [&_th]:text-left [&_th]:font-medium"
        dangerouslySetInnerHTML={{ __html: ficheHtml }}
      />
      <details
        key={slug}
        className="group/source mt-10 min-w-0 border-y border-neutral-950/10"
      >
        <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 text-base font-medium hover:text-accent sm:text-sm [&::-webkit-details-marker]:hidden">
          Voir le code source
          <ChevronDownIcon className="size-4 shrink-0 fill-current group-open/source:rotate-180" />
        </summary>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-950/10 py-4 text-base sm:text-sm">
          <p className="min-w-0 break-all font-mono text-muted">
            {definition.slug}.tsx
          </p>
          <button
            className="relative inline-flex h-9 shrink-0 items-center rounded-md border border-neutral-950/15 px-3 font-medium hover:bg-neutral-50"
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(sourceCode);
                setCopyStatus("Code copié.");
              } catch {
                setCopyStatus(
                  "Copie impossible : sélectionne le code ci-dessous.",
                );
              }
            }}
          >
            <span
              aria-hidden
              className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,3rem)] -translate-1/2"
            />
            Copier le code
          </button>
          <p
            role="status"
            className="w-full text-pretty text-muted empty:hidden"
          >
            {copyStatus}
          </p>
        </div>
        <pre
          tabIndex={0}
          aria-label="Code source de l'effet"
          className="mb-4 max-h-140 overflow-auto rounded-md bg-neutral-950 p-5 text-base/7 text-neutral-100 sm:text-sm/6"
        >
          <code>{sourceCode}</code>
        </pre>
      </details>
    </main>
  );
}
