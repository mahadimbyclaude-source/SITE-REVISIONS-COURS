// Rendu Markdown + KaTeX des exercices perso, dans le navigateur : mêmes extensions
// et mêmes macros que le site (src/lib/math/plugins.mjs), puis assainissement du HTML.
//  - le HTML brut écrit dans le Markdown n'est jamais transmis (pas d'allowDangerousHtml) ;
//  - DOMPurify retire ensuite tout ce qui pourrait s'exécuter (scripts, attributs on*,
//    liens javascript:…) en gardant le rendu de KaTeX (HTML, SVG, MathML).
import DOMPurify from 'dompurify';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { rehypePlugins, remarkPlugins } from '../math/plugins.mjs';

const processeur = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkPlugins)
  .use(remarkRehype)
  .use(rehypePlugins)
  .use(rehypeStringify);

const CONFIG_PURIFY = {
  USE_PROFILES: { html: true, svg: true, mathMl: true },
  ADD_TAGS: ['semantics', 'annotation'],
  ADD_ATTR: ['encoding'],
  FORBID_TAGS: ['style', 'form', 'input', 'button', 'textarea', 'select', 'iframe', 'object', 'embed'],
};

export function assainir(html: string): string {
  return DOMPurify.sanitize(html, CONFIG_PURIFY) as string;
}

export function rendreMarkdownPerso(source: string): string {
  try {
    return assainir(String(processeur.processSync(source)));
  } catch {
    return '<p class="vide">Ce texte n’a pas pu être affiché.</p>';
  }
}

/** Texte court (titre) sans paragraphe englobant. */
export function rendreEnLignePerso(source: string): string {
  return rendreMarkdownPerso(source)
    .trim()
    .replace(/^<p>([\s\S]*)<\/p>$/, '$1');
}

/** Messages des erreurs KaTeX (formule mal écrite) contenues dans un HTML rendu. */
export function erreursFormules(html: string): string[] {
  const modele = document.createElement('template');
  modele.innerHTML = html;
  return [...modele.content.querySelectorAll('.katex-error')].map((el) => {
    const source = el.textContent?.trim() ?? '';
    return source.length > 60 ? `${source.slice(0, 60)}…` : source;
  });
}
