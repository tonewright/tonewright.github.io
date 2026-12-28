/** What no public text says (a release note, a published guide, the site): a game's or its publisher's name, and words
 * that read as if Overtone ships a game's own data or works around its protection. */
export const UNSAID = /\b(Wuthering Waves|Zenless Zone Zero|Genshin|Honkai|Kuro|HoYoverse|miHoYo|NSFW|anti-?cheat|game(?:'s)? (?:own )?(?:data|files|assets))\b/i;

/** The same names as the other languages write them. */
const ELSEWHERE = /鸣潮|鳴潮|(?<!\p{L})명조|绝区零|ゼンレスゾーンゼロ|젠레스|原神|(?<!\p{L})원신|Геншин|Вутерінг|崩坏[：:3]|崩壊[：:3]|붕괴\s?[:3]|Хонкай|库洛|クロゲームズ|쿠로\s?게임즈|米哈游|미호요|호요버스|反作弊|アンチチート|안티\s?치트|античіт|antitrampas/iu;

const APOSTROPHE = /[‘’]|&(?:#0*39|#x0*27|apos|rsquo|lsquo|#8217);/gi;

/** The first word of `text` no public text says, or `null`; a curled or escaped apostrophe is read as a straight one. */
export const unsaid = (text: string): string | null => (UNSAID.exec(text.replace(APOSTROPHE, "'")) ?? ELSEWHERE.exec(text))?.[0] ?? null;
