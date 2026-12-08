import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Hero from "@/components/site/Hero";
import Listings from "@/components/site/Listings";
import Services from "@/components/site/Services";
import Process from "@/components/site/Process";
import Bio from "@/components/site/Bio";
import RecentSales from "@/components/site/RecentSales";
import Testimonials from "@/components/site/Testimonials";
import BookingSection from "@/components/site/BookingSection";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Jackie Chang | Orlando Real Estate" },
      {
        name: "description",
        content:
          "Jackie Chang helps buyers, sellers and investors across Orlando, Winter Park, Lake Nona, Windermere, Dr. Phillips and Kissimmee. Book a free consultation.",
      },
      { property: "og:title", content: "Jackie Chang | Orlando Real Estate" },
      {
        property: "og:description",
        content:
          "Stop searching. Start living in Central Florida. Tailored guidance for buyers, sellers and investors in Greater Orlando.",
      },
    ],
  }),
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Listings />
        <Services />
        <Process />
        <Bio />
        <RecentSales />
        <Testimonials />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}