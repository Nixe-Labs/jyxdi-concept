import Link from "next/link";
import FadeIn from "@/components/home/FadeIn";
import { BASE } from "@/lib/base";

// two paintings finished at her weddings: one held up under the canopy, one signed at the venue
const PAINTINGS = [
  { img: "wed-reveal", cap: "Held up under the canopy", alt: "Jyxdi holding up a finished family portrait, signed JYXDI, under a white floral canopy hung with brass bells" },
  { img: "wed-aisle", cap: "Signed, at the venue", alt: "A finished painting of a couple walking hand in hand down a red carpet, signed JYXDI, at the venue beside a table with her palette" },
];
const photo = (name: string, w: number) => `${BASE}/img/${name}-${w}.webp`;

/** Before the inquiry: what the couple keeps, and her ceremony and reception package in the words of her flyer
    (no price, as everywhere on this page). */
export default function Keep() {
  return (
    <section className="lp-keep section" data-mood="cream" aria-labelledby="lp-keep-title">
      <FadeIn className="lp-keep__head" stagger={0.1} y={30}>
        <div>
          <p className="c-kicker">Yours to keep</p>
          <h2 id="lp-keep-title" className="c-h2">Wedding paintings, <em>finished.</em></h2>
        </div>
        <p className="lede">Signed JYXDI, and yours: an original of your day.</p>
      </FadeIn>
      <FadeIn as="ul" className="lp-keep__row" stagger={0.12} y={40}>
        {PAINTINGS.map((p) => (
          <li key={p.img}>
            <figure>
              <img src={photo(p.img, 1400)} srcSet={`${photo(p.img, 800)} 800w, ${photo(p.img, 1400)} 1400w`} sizes="(max-width: 899px) 46vw, 500px" width={1400} height={1750} alt={p.alt} loading="lazy" decoding="async" />
              <figcaption>{p.cap}</figcaption>
            </figure>
          </li>
        ))}
      </FadeIn>
      <FadeIn className="lp-keep__deal" y={30}>
        <p className="c-kicker">Wedding &amp; reception package</p>
        <p>Capture both of the most meaningful moments of your day, your ceremony and your reception, with a special package rate. Enjoy a package discount when you book both paintings.</p>
        <Link href="#inquire" className="c-link">Ask about the package →</Link>
      </FadeIn>
    </section>
  );
}
