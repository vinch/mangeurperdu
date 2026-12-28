export const BOOK_TITLE = "L’homme qui ne savait plus manger";
export const BOOK_SUBTITLE = "Comment nous avons perdu notre bon sens alimentaire";
export const BOOK_AUTHOR = "Vincent Battaglia";
export const BOOK_RELEASE_ISO = "2027-03-04";
const formatRelease = (options: Intl.DateTimeFormatOptions) =>
  new Date(BOOK_RELEASE_ISO).toLocaleDateString("fr-FR", { ...options, timeZone: "UTC" });
/** « mars 2027 » */
export const BOOK_RELEASE_MONTH = formatRelease({ month: "long", year: "numeric" });
/** « 4 mars 2027 » */
export const BOOK_RELEASE_DATE = formatRelease({ dateStyle: "long" });
export const BOOK_PUBLISHER = "Thierry Souccar Éditions";
export const BOOK_PUBLISHER_URL = "https://www.thierrysouccar.com";
export const BOOK_PUBLISHER_LOGO = "/logo-souccar.png";

export const BOOK_ISBN = "9782488896450";
/** Identifiant Amazon : le même ISBN dans son ancien format à 10 chiffres. */
const BOOK_ASIN = "2488896454";
const amazon = (domain: string) => `https://www.${domain}/dp/${BOOK_ASIN}/`;

/**
 * Amazon où le livre est précommandable, par pays du visiteur (code ISO).
 * Vérifié le 2026-12-21. Pas de fiche commandable sur amazon.com (US),
 * .co.uk, .nl, .pl, .ae, .sa, .com.br, .co.jp, .com.au, .in, .com.mx,
 * .com.tr, .eg : ces pays et tous les autres tombent sur amazon.fr,
 * qui livre à l’international.
 */
export const BOOK_AMAZON_DEFAULT = amazon("amazon.fr");
export const BOOK_AMAZON_BY_COUNTRY: Record<string, string> = {
  FR: amazon("amazon.fr"),
  BE: amazon("amazon.com.be"),
  CA: amazon("amazon.ca"),
  DE: amazon("amazon.de"),
  AT: amazon("amazon.de"),
  IT: amazon("amazon.it"),
  ES: amazon("amazon.es"),
  IE: amazon("amazon.ie"),
  SE: amazon("amazon.se"),
  SG: amazon("amazon.sg"),
  ZA: amazon("amazon.co.za"),
};

/** Redirige vers l’Amazon du pays du visiteur (voir livre/precommander). */
export const BOOK_PREORDER_URL = "/livre/precommander";

export const BOOK_COVER_ALT = `Couverture du livre « ${BOOK_TITLE} » de ${BOOK_AUTHOR}`;

export const BOOK_RELEASE_SHORT = `Sortie en ${BOOK_RELEASE_MONTH}`;
export const BOOK_RELEASE_FULL = `Sortie en ${BOOK_RELEASE_MONTH} chez ${BOOK_PUBLISHER}`;
export const BOOK_RELEASE_ABOUT = `en ${BOOK_RELEASE_MONTH} chez ${BOOK_PUBLISHER}`;
export const BOOK_RELEASE_TAGLINE = `Le livre qui questionne nos certitudes alimentaires — sortie en ${BOOK_RELEASE_MONTH} chez ${BOOK_PUBLISHER}.`;
export const BOOK_META_DESCRIPTION = `${BOOK_SUBTITLE}. ${BOOK_RELEASE_FULL}.`;
