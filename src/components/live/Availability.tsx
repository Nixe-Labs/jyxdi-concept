"use client";
/* The availability page's calendar (the inquiry's own, larger): the visitor finds their day, booked ones crossed out, sees it
   written in ink, and takes it to the inquiry, where it's already on the invitation card (/live-painting/?date=…#inquire). */
import "@/app/styles/inquiry.css";
import { useRef, useState } from "react";
import Link from "next/link";
import { getLenis } from "@/components/chrome/SmoothScroll";
import Calendar, { longDate } from "./inquiry/Calendar";
import { Ink } from "./Inquiry";

export default function Availability() {
  const [date, setDate] = useState("");
  const side = useRef<HTMLDivElement>(null);
  // phones: the calendar fills the screen and the day is written below it, so bring the way on up into view
  const pick = (d: string) => {
    setDate(d);
    requestAnimationFrame(() => {
      const { bottom } = side.current!.querySelector(".btn")!.getBoundingClientRect();
      if (bottom <= innerHeight - 24) return;
      const to = scrollY + bottom - innerHeight + 40;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(to, { duration: 1.1 });
      else scrollTo({ top: to, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  };
  return (
    <div className="av__body">
      <Calendar id="av-date" value={date} onPick={pick} />
      <div className="av__side" ref={side}>
        <p className="fm-label">Your date</p>
        <p className="av__day" aria-live="polite">
          {date ? <><span className="sr-only">{longDate(date)}</span><span aria-hidden><Ink key={date} text={longDate(date).replace(", ", ",\n")} write /></span></> : <i>Not chosen yet</i>}
        </p>
        {date ? (
          <>
            <p className="av__open">Open for inquiries</p>
            <Link href={`/live-painting/?date=${date}#inquire`} className="btn btn--ink btn--lg"><span>Inquire about this date</span><i aria-hidden>→</i></Link>
          </>
        ) : <p className="av__hint">Choose a day on the calendar to check it.</p>}
        <p className="fm-mail">Prefer email? <a href="mailto:artbyjyxdi@gmail.com">artbyjyxdi@gmail.com</a></p>
      </div>
    </div>
  );
}
