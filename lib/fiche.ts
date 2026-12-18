// Le texte des fiches effect.md (sans l'en-tête), et un petit convertisseur
// Markdown → HTML suffisant pour les fiches : titres, paragraphes, listes,
// tableaux, blocs de code, `code`, **gras** et liens.

const fiches = import.meta.glob<string>("../elements/*/effect.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const getFicheBody = (slug: string) => {
  const texte = fiches[`../elements/${slug}/effect.md`] ?? "";
  return texte.replace(/^---\n[\s\S]*?\n---\n?/, "").trim();
};

const echapper = (texte: string) =>
  texte
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const enLigne = (texte: string) =>
  echapper(texte)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');

// Coupe une ligne de tableau sur les « | », sauf ceux écrits « \| » (un vrai « | » dans la cellule).
const cellules = (ligne: string) =>
  ligne
    .trim()
    .replace(/^\||(?<!\\)\|$/g, "")
    .split(/(?<!\\)\|/)
    .map((cellule) => cellule.trim().replaceAll("\\|", "|"));

export const markdownToHtml = (markdown: string) => {
  const lignes = markdown.split("\n");
  const html: string[] = [];
  let i = 0;

  while (i < lignes.length) {
    const ligne = lignes[i];

    if (ligne.startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lignes.length && !lignes[i].startsWith("```")) {
        code.push(lignes[i]);
        i++;
      }
      i++;
      html.push(`<pre><code>${echapper(code.join("\n"))}</code></pre>`);
    } else if (/^#{1,6} /.test(ligne)) {
      const niveau = ligne.indexOf(" ");
      html.push(`<h${niveau}>${enLigne(ligne.slice(niveau + 1))}</h${niveau}>`);
      i++;
    } else if (ligne.startsWith("|")) {
      const tableau: string[] = [];
      while (i < lignes.length && lignes[i].startsWith("|")) {
        tableau.push(lignes[i]);
        i++;
      }
      const [entete, , ...rangees] = tableau.map(cellules);
      html.push(
        `<table><thead><tr>${entete.map((c) => `<th>${enLigne(c)}</th>`).join("")}</tr></thead><tbody>${rangees
          .map(
            (r) =>
              `<tr>${r.map((c) => `<td>${enLigne(c)}</td>`).join("")}</tr>`,
          )
          .join("")}</tbody></table>`,
      );
    } else if (/^[-*] /.test(ligne)) {
      const items: string[] = [];
      while (i < lignes.length && /^[-*] /.test(lignes[i])) {
        items.push(`<li>${enLigne(lignes[i].slice(2))}</li>`);
        i++;
      }
      html.push(`<ul>${items.join("")}</ul>`);
    } else if (ligne.trim() === "") {
      i++;
    } else {
      const paragraphe: string[] = [];
      while (
        i < lignes.length &&
        lignes[i].trim() !== "" &&
        !/^(#|```|\||[-*] )/.test(lignes[i])
      ) {
        paragraphe.push(lignes[i]);
        i++;
      }
      html.push(`<p>${enLigne(paragraphe.join(" "))}</p>`);
    }
  }

  return html.join("\n");
};
