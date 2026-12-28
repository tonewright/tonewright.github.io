/** What no public text says (a release note, a published guide, the site): a game's or its publisher's name, and words
 * that read as if Overtone ships a game's own data or works around its protection. */
export const UNSAID = /\b(Wuthering Waves|Zenless Zone Zero|Genshin|Honkai|Kuro|HoYoverse|miHoYo|NSFW|anti-?cheat|game(?:'s)? (?:own )?(?:data|files|assets))\b/i;

const APOSTROPHE = /[‘’]|&(?:#0*39|#x0*27|apos|rsquo|lsquo|#8217);/gi;

/** The first word of `text` no public text says, or `null`; a curled or escaped apostrophe is read as a straight one. */
export const unsaid = (text: string): string | null => UNSAID.exec(text.replace(APOSTROPHE, "'"))?.[0] ?? null;
