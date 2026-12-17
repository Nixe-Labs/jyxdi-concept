import type { Metadata } from "next";
import "../../styles/availability.css";
import FadeIn from "@/components/home/FadeIn";
import Availability from "@/components/live/Availability";
import Footer from "@/components/chrome/Footer";

export const metadata: Metadata = {
  title: "Live Painting Availability",
  description: "Check whether your wedding or event date is open for live painting by Jyxdi, then send your inquiry with the date already filled in.",
};

/* cream (the calendar) → black footer */
export default function AvailabilityPage() {
  return (
    <>
      <main>
        <section className="av" data-mood="cream" aria-labelledby="av-title">
          <FadeIn className="av__head" stagger={0.1} y={24}>
            <div>
              <p className="c-kicker">Live painting · Availability</p>
              <h1 id="av-title" className="av__title">Is your date <em>open?</em></h1>
            </div>
            <p className="lede">Jyxdi takes a limited number of weddings and events each season, and is now booking 2027 and 2028. Find your day on the calendar: the dates she has already booked are crossed out.</p>
          </FadeIn>
          <Availability />
        </section>
      </main>
      <Footer />
    </>
  );
}
