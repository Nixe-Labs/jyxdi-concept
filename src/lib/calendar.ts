import { BASE } from "@/lib/base";

/** Eternal Light, Jyxdi's 2027 calendar: twelve of her paintings, one a month, each a removable 8 × 10″ print.
    Not on jyxdi.com's Shopify yet: the button stays off until she adds it and `variantId` is set.
    shortcut: the month order is her flyer's grid read row by row, and three pictures (cal-hanuman-2, cal-lakshmi,
    cal-saraswati) are cut from that flyer; swap in her own files and order once she sends them. */
export const CAL = {
  slug: "eternal-light-2027",
  t: "Eternal Light 2027",
  price: 88,
  variantId: 0,
  available: false,
  cover: { t: "Bloom", img: "bloom-600" },
  months: [
    { t: "Pashupatinath", img: "pashupatinath-600", slug: "pashupatinath" },
    { t: "Maa Durga", img: "cal-durga" },
    { t: "Kalki", img: "cal-kalki", slug: "kalki" },
    { t: "Kalabhairava", img: "kalabhairava-600", slug: "kalabhairava" },
    { t: "Twin Flame 2.0", img: "cal-twin-flame-2" },
    { t: "The First Offering", img: "the-first-offering-600", slug: "the-first-offering" },
    { t: "Hanuman 2.0", img: "cal-hanuman-2" },
    { t: "Saraswati", img: "saraswati-1-600", slug: "saraswati-1" },
    { t: "Maa Lakshmi", img: "cal-lakshmi" },
    { t: "Maa Saraswati", img: "cal-saraswati" },
    { t: "The Dual Dharma", img: "the-dual-dharma-600", slug: "the-dual-dharma" },
    { t: "Twin Flame", img: "twin-flame-600", slug: "twin-flame" },
  ] as { t: string; img: string; slug?: string }[],
};

export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const calImg = (img: string) => `${BASE}/img/${img}.webp`;
/** Where month m (0-11) of 2027 starts in a Sunday-first week, and how many days it has. */
export const monthDays = (m: number) => ({ first: new Date(2027, m, 1).getDay(), len: new Date(2027, m + 1, 0).getDate() });
