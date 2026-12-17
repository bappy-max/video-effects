import { useNavigate, useOutletContext, type MetaFunction } from "react-router";
import { CategoryNavigation } from "../components/category-navigation";
import { catalog, type CatalogEntry } from "../../lib/element-payload";
import { ElementCard } from "../components/element-card";
import { withBase } from "../../lib/base";

export const meta: MetaFunction = () => [
  {
    tagName: "link",
    rel: "alternate",
    type: "text/plain",
    href: withBase("llms.txt"),
    title: "Liste des effets pour les IA",
  },
  { title: "Video Effects — bibliothèque d'effets Remotion" },
  {
    name: "description",
    content:
      "Effets vidéo pour vos projets Remotion : aperçu, installation et code source modifiable.",
  },
];

// Minuscules et sans accents, pour que « anime » trouve « animé ».
const normaliser = (texte: string) =>
  texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const correspond = ({ definition }: CatalogEntry, recherche: string) => {
  const texte = normaliser(
    [
      definition.displayName,
      definition.slug,
      definition.category,
      definition.description,
      ...definition.tags,
    ].join(" "),
  );
  return normaliser(recherche)
    .split(/\s+/)
    .filter(Boolean)
    .every((mot) => texte.includes(mot));
};

export default function Library() {
  const { search } = useOutletContext<{ search: string }>();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(search);
  const recherche = searchParams.get("q") ?? "";

  const categories = [
    ...new Set(catalog.map(({ definition }) => definition.category)),
  ];
  const category =
    categories.find(
      (item) => item.toLowerCase() === searchParams.get("category"),
    ) ?? null;

  const visible = catalog.filter(
    (entry) =>
      (category === null || entry.definition.category === category) &&
      correspond(entry, recherche),
  );

  const chercher = (valeur: string) => {
    const params = new URLSearchParams(search);
    if (valeur === "") params.delete("q");
    else params.set("q", valeur);
    navigate(
      { search: params.toString() },
      { replace: true, preventScrollReset: true },
    );
  };

  return (
    <main id="main" className="pt-6 pb-12">
      <h1 className="sr-only">Effets</h1>
      <section aria-label="Effets">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <CategoryNavigation category={category} />
          <input
            type="search"
            value={recherche}
            onChange={(event) => chercher(event.target.value)}
            placeholder="Rechercher par nom ou par tag…"
            aria-label="Rechercher un effet par nom ou par tag"
            className="h-10 w-full rounded-md border border-neutral-950/15 bg-white px-3 text-base sm:w-72 sm:text-sm"
          />
        </div>
        {visible.length === 0 ? (
          <p className="pt-10 text-base text-muted">
            Aucun effet ne correspond à « {recherche} ».
          </p>
        ) : (
          <ul
            role="list"
            className="grid grid-cols-2 gap-x-6 gap-y-10 pt-6 sm:grid-cols-3 lg:grid-cols-4"
          >
            {visible.map((entry) => (
              <ElementCard
                key={entry.definition.slug}
                entry={entry}
                onTagClick={chercher}
              />
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
