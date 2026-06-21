import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { History } from "@/components/History";
import { HeritageStrip } from "@/components/HeritageStrip";
import { Services } from "@/components/Services";
import { Barbers } from "@/components/Barbers";
import { Visit } from "@/components/Visit";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <History />
        <HeritageStrip />
        <Services />
        <Barbers />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
