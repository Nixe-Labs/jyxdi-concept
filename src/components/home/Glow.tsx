import Link from "next/link";
import FadeIn from "./FadeIn";
import { UvRoom } from "./AfterDark";
import { UV_PAIRS } from "@/lib/catalog";
import { BASE } from "@/lib/base";

const { day, uv } = UV_PAIRS.karrupusaamy;

/** The UV glow on the homepage (Akka's plan, after the weddings): Karrupusaamy in the blacklight room, with the dimmer
    and the switch in the visitor's hands; beside the words, her own film of a real canvas (Twin Flame 2.0) as the lights
    go out, which she asked for here. It plays on tap. The same room, without the film, closes his own page. */
export default function Glow() {
  return (
    <UvRoom day={day} uv={uv} alt="Karrupusaamy" aria-labelledby="c-glow-title" head={
      <FadeIn stagger={0.1} y={30}>
        <p className="c-kicker">Signature UV Glow Canvas</p>
        <h2 id="c-glow-title" className="c-h2">Switch off <em>the lights.</em></h2>
        <p className="lede">The canvas, with fluorescent pigment painted on by hand. By day it looks like the original; under a blacklight, it lights up.</p>
        <p className="uvr__hint">Slide the lights down to blacklight, or tap Lights off.</p>
        <figure className="uvr__film">
          <video src={`${BASE}/video/uv-twin-flame.mp4`} poster={`${BASE}/video/uv-twin-flame-sm.jpg`} width={720} height={900} controls muted playsInline preload="none" aria-label="Twin Flame 2.0, a painting by Jyxdi, filmed with the room lights on, then under a blacklight, where it glows, then with the lights back on" />
          <figcaption>On film: Twin Flame 2.0, as the lights go out and come back on.</figcaption>
        </figure>
      </FadeIn>
    }>
      <Link href="/shop/karrupusaamy/" className="btn btn--gold"><span>Shop Karrupusaamy</span><i>→</i></Link>
      <Link href="/shop/#formats" className="c-link">Explore art formats →</Link>
    </UvRoom>
  );
}
