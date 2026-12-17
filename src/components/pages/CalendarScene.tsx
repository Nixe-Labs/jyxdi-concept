"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FadeIn from "@/components/home/FadeIn";
import { CAL, MONTHS, calImg, monthDays } from "@/lib/calendar";
import { useCart } from "@/lib/cart";

gsap.registerPlugin(ScrollTrigger);

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];

/** Add to bag; off (and says so) until the calendar is a product on jyxdi.com. */
export function CalAdd({ big = false }: { big?: boolean }) {
  const add = useCart((s) => s.add);
  return (
    <button type="button" className={`btn btn--ink ${big ? "btn--lg" : ""}`} disabled={!CAL.available}
      onClick={() => add({ variantId: CAL.variantId, slug: CAL.slug, title: CAL.t, image: calImg(CAL.cover.img), option: "Wall calendar", price: CAL.price })}>
      <span>{CAL.available ? `Add to bag · $${CAL.price}` : "Coming soon"}</span><i aria-hidden>+</i>
    </button>
  );
}

/** One page of the calendar: the cover (m = -1), or a month's painting over its 2027 dates. */
function Sheet({ m, frame = false }: { m: number; frame?: boolean }) {
  if (m < 0) return (
    <div className="cl-sheet cl-sheet--cover">
      <i className="cl-paper" />
      <img src={calImg(CAL.cover.img)} alt="" decoding="async" />
      <p className="cl-cover"><small>Jyxdi</small><span>Eternal Light</span><b>2027</b><small>A year of intention</small></p>
    </div>
  );
  const { first, len } = monthDays(m);
  return (
    <div className="cl-sheet">
      <i className="cl-paper" />
      <div className="cl-sheet__art">
        {frame && <i className="cl-frame" />}
        <img src={calImg(CAL.months[m].img)} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="cl-sheet__foot">
        <p className="cl-sheet__m"><b>{MONTHS[m]}</b><span>2027</span></p>
        <ol className="cl-days">
          {WEEK.map((d, i) => <li key={`w${i}`} className="is-head">{d}</li>)}
          {Array.from({ length: len }, (_, d) => <li key={d} style={d ? undefined : { gridColumnStart: first + 1 }}>{d + 1}</li>)}
        </ol>
      </div>
    </div>
  );
}

/** The wall calendar on its spiral: December at the back, every page above it a leaf that turns over the spiral.
    `still`: only the cover (the homepage and the shop), so the twelve paintings don't load there. */
export function CalendarObject({ still = false }: { still?: boolean }) {
  return (
    <div className="cl-cal" role="img" aria-label="Eternal Light 2027: a spiral-bound wall calendar with a painting by Jyxdi for every month">
      <div className="cl-cal__stack" aria-hidden>
        <div className="cl-base">{still ? <div className="cl-sheet"><i className="cl-paper" /></div> : <Sheet m={11} frame />}</div>
        {[-1, ...(still ? [] : Array.from({ length: 11 }, (_, i) => i))].map((m, i) => (
          <div key={m} className="cl-leaf" style={{ zIndex: 20 - i }}>
            <Sheet m={m} />
            <i className="cl-shade" />
            <i className="cl-leaf__back" />
          </div>
        ))}
        <div className="cl-spiral">{Array.from({ length: 22 }, (_, i) => <i key={i} />)}</div>
      </div>
    </div>
  );
}

/** The calendar page's opening: the words beside the calendar, whose months turn as you scroll (a paused GSAP timeline
    scrubbed by the scroll, like the manga's book). At the end December's print lifts off into a gold frame: remove, frame,
    keep. Reduced motion, a screen too short to pin it (a phone on its side) or no script: the calendar rests on its cover
    and the year is listed below. */
export default function CalendarScene() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const mm = gsap.matchMedia();
    mm.add({ film: "(prefers-reduced-motion: no-preference) and (min-height: 600px)", narrow: "(max-width: 899px)" }, ({ conditions }) => {
      const { film, narrow } = conditions!;
      if (!film) return;
      el.classList.add("is-film");
      const leaves = gsap.utils.toArray<HTMLElement>(".cl-leaf", el), base = el.querySelector(".cl-base")!;
      const month = el.querySelector(".cl-now__m")!, title = el.querySelector(".cl-now__t")!;
      const at = (i: number) => 0.4 + i * 1.15, keepAt = at(leaves.length) + 0.5;
      let shown = -1, beat = "";
      const show = (now: number) => {
        const i = leaves.filter((_, j) => now >= at(j) + 0.5).length; // a leaf past upright shows the next month
        if (i !== shown) { shown = i; el.dataset.m = String(i); month.textContent = i ? MONTHS[i - 1] : "The cover"; title.textContent = i ? CAL.months[i - 1].t : CAL.cover.t; }
        const b = now >= keepAt ? "keep" : "year";
        if (b !== beat) { beat = b; el.dataset.beat = b; }
      };
      // a refresh (Back, resize) pauses the scrub and sets the film without its callbacks: land on the scroll's month, caption too
      const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, onUpdate: () => show(tl.time()),
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.9, onRefresh: (st) => { tl.progress(st.progress); show(tl.time()); } } });
      leaves.forEach((leaf, i) => {
        tl.fromTo(leaf, { rotationX: 0 }, { rotationX: 172, duration: 1 }, at(i))
          // the faces fade, not the leaf: opacity on the leaf flattens it and shows the painting mirrored instead of the paper back.
          // On a phone the words sit above the calendar, so the page is gone before it passes upright
          .fromTo(leaf.querySelectorAll(".cl-sheet, .cl-leaf__back"), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.4, ease: "power1.in" }, at(i) + (narrow ? 0.1 : 0.35));
        if (!narrow) tl.fromTo(leaf.querySelector(".cl-shade"), { opacity: 0 }, { opacity: 0.4, duration: 0.5, ease: "power1.in" }, at(i));
      });
      // remove, frame, keep: the calendar falls away and December's print comes forward in a gold frame
      tl.to([el.querySelector(".cl-spiral"), base.querySelector(".cl-paper"), base.querySelector(".cl-sheet__foot")], { opacity: 0, duration: 1.2 }, keepAt)
        .fromTo(base.querySelector(".cl-sheet__art"), { scale: 1, yPercent: 0 }, { scale: 1.12, yPercent: 8, duration: 1.4 }, keepAt)
        .fromTo(base.querySelector(".cl-frame"), { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.2 }, keepAt + 0.2)
        .to({}, { duration: 0.6 });
      show(0);
      return () => { el.classList.remove("is-film"); delete el.dataset.beat; delete el.dataset.m; };
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="cl-scene" data-mood="cream" aria-labelledby="cl-title">
      <div className="cl-stage">
        <div className="cl-copy">
          <p className="c-kicker">New · The 2027 calendar</p>
          <h1 id="cl-title" className="cl-title">Eternal <em>Light</em></h1>
          <p className="cl-sub">A year of intention</p>
          <p className="lede">Twelve of Jyxdi&apos;s paintings, one for every month. Each is a removable 8 × 10″ fine art print, made to be framed and kept long after 2027 ends.</p>
          <p className="cl-price">${CAL.price} <small>CAD</small></p>
          <CalAdd big />
        </div>
        <div className="cl-art">
          <CalendarObject />
          <div className="cl-beats">
            <p className="cl-now" aria-hidden><span className="cl-now__m">The cover</span><span className="cl-now__t">{CAL.cover.t}</span><span className="cl-hint">Scroll to turn the months</span></p>
            <p className="cl-keep"><b>Remove · Frame · Keep</b><span>Each month features a removable 8 × 10-inch fine art print, perfect for framing and year-round enjoyment.</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Her note from the flyer, in her words. */
export function CalNote() {
  return (
    <section className="cl-note section" data-mood="burgundy" aria-labelledby="cl-note-title">
      <FadeIn className="cl-note__in" stagger={0.08} y={26}>
        <p className="c-kicker" id="cl-note-title">A note from the artist</p>
        <p>Eternal Light was created to bring art, spirituality and intention into your everyday life.</p>
        <p>Each month invites you to slow down, practise gratitude and reconnect with yourself through the beauty and symbolism of divine art.</p>
        <p>I wanted to create something that lasts beyond the year. Each artwork is designed to be removed, framed and cherished long after 2027 comes to an end.</p>
        <p>May this collection remind you that even in moments of darkness, there is always light within you.</p>
        <p className="cl-note__sign"><span>With love,</span><em>Jyothee Murali</em><small>Jyxdi</small></p>
      </FadeIn>
    </section>
  );
}

/** The year at a glance: each month's painting (linked to its shop page where it has one), what's inside, and the way to buy. */
export function CalYear() {
  return (
    <section className="cl-year section" data-mood="cream" aria-labelledby="cl-year-title">
      <FadeIn className="cl-year__head" stagger={0.08} y={26}>
        <p className="c-kicker">The 2027 art collection</p>
        <h2 id="cl-year-title" className="c-h2">12 months. <em>12 collectible artworks.</em></h2>
      </FadeIn>
      <FadeIn as="ol" className="cl-grid" stagger={0.04} y={30}>
        {CAL.months.map((w, i) => {
          const inner = <><img src={calImg(w.img)} alt="" loading="lazy" decoding="async" /><span><small>{MONTHS[i]}</small>{w.t}</span></>;
          return <li key={w.img}>{w.slug ? <Link href={`/shop/${w.slug}/`}>{inner}</Link> : <div>{inner}</div>}</li>;
        })}
      </FadeIn>
      <FadeIn as="ul" className="cl-feats" stagger={0.08} y={20}>
        <li><b>Monthly gratitude</b></li>
        <li><b>Monthly intention</b></li>
        <li><b>Frame-worthy 8 × 10″ artworks</b></li>
      </FadeIn>
      <FadeIn className="cl-buy" y={24}>
        <p className="cl-buy__line">More than a calendar. <em>A collection of art to cherish for years to come.</em></p>
        <div className="cl-buy__row"><p className="cl-price">${CAL.price} <small>CAD</small></p><CalAdd big /></div>
      </FadeIn>
    </section>
  );
}
