/**
 * i18n al client — intercanvi CAT/ES
 * ----------------------------------
 * Aplica els textos del diccionari (src/data/i18n.ts) als elements marcats:
 *   - data-i18n="clau"            → canvia textContent
 *   - data-i18n-html="clau"       → canvia innerHTML (per a textos amb format)
 *   - data-i18n-attr="attr:clau"  → canvia un atribut (p. ex. aria-label:lang.aria)
 *   - data-lang-btn="ca|es"       → botó del selector (rep estat actiu)
 * La preferència es desa a localStorage. Per defecte: català.
 */
import { i18n, DEFAULT_LANG, LANGS } from '../data/i18n';
import type { Lang } from '../data/i18n';

const STORAGE_KEY = 'lesflors-lang';

function isLang(v: unknown): v is Lang {
  return typeof v === 'string' && (LANGS as readonly string[]).includes(v);
}

/** Idioma inicial: preferència desada o, si no, català (públic local). */
function detectInitial(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  return isLang(saved) ? saved : DEFAULT_LANG;
}

function apply(lang: Lang): void {
  const dict = i18n[lang] ?? i18n[DEFAULT_LANG];
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const val = dict[el.dataset.i18n as string];
    if (val != null) el.textContent = val;
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-html]').forEach((el) => {
    const val = dict[el.dataset.i18nHtml as string];
    if (val != null) el.innerHTML = val;
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-attr]').forEach((el) => {
    // format: "attr:clau" o diversos separats per ";"
    (el.dataset.i18nAttr as string).split(';').forEach((pair) => {
      const [attr, key] = pair.split(':').map((s) => s.trim());
      if (attr && key && dict[key] != null) el.setAttribute(attr, dict[key]);
    });
  });

  // estat visual dels botons del selector
  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('is-active', active);
  });
}

function setLang(lang: Lang): void {
  localStorage.setItem(STORAGE_KEY, lang);
  apply(lang);
}

// Inicialització
apply(detectInitial());

document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.langBtn;
    if (isLang(lang)) setLang(lang);
  });
});
