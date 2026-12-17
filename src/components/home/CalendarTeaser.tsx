import Link from "next/link";
import FadeIn from "./FadeIn";
import { CalendarObject } from "@/components/pages/CalendarScene";

/** New this season: the 2027 calendar on its cover, and the way to its page (no price on the homepage: Akka). */
export default function CalendarTeaser() {
  return (
    <section className="section cl-teaser" data-mood="cream" aria-labelledby="cl-teaser-title">
      <div className="cl-teaser__in">
        <FadeIn className="cl-teaser__media" y={50}><CalendarObject still /></FadeIn>
        <FadeIn stagger={0.1} y={26}>
          <p className="c-kicker">New · The 2027 calendar</p>
          <h2 id="cl-teaser-title" className="c-h2">Eternal Light, <em>a year of intention.</em></h2>
          <p className="lede">Twelve of Jyxdi&apos;s paintings, one for every month. Each is a removable 8 × 10″ fine art print, made to be framed and kept.</p>
          <div><Link href="/calendar/" className="btn btn--line"><span>See the calendar</span><i>→</i></Link></div>
        </FadeIn>
      </div>
    </section>
  );
}
