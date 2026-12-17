import type { Metadata } from "next";
import "../styles/calendar.css";
import CalendarScene, { CalNote, CalYear } from "@/components/pages/CalendarScene";
import Footer from "@/components/chrome/Footer";

export const metadata: Metadata = {
  title: "Eternal Light 2027 calendar",
  description: "Eternal Light, Jyxdi's 2027 calendar: 12 months, 12 collectible artworks, each a removable 8 × 10″ fine art print. $88 CAD.",
};

/* cream (the calendar, its months turning) → burgundy (her note) → cream (the year, and the way to buy) → black footer */
export default function CalendarPage() {
  return (
    <>
      <main className="cl">
        <CalendarScene />
        <CalNote />
        <CalYear />
      </main>
      <Footer />
    </>
  );
}
