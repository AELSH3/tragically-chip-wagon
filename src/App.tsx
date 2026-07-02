import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedItems from "./components/FeaturedItems";
import Menu from "./components/Menu";
import About from "./components/About";
import Reviews from "./components/Reviews";
import VisitInfo from "./components/VisitInfo";
import HoursLocation from "./components/HoursLocation";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedItems />
      <Menu />
      <About />
      <Reviews />
      <VisitInfo />
      <HoursLocation />
      <FAQ />
      <Footer />
    </main>
  );
}
