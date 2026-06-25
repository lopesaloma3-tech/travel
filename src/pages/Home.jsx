import { Hero } from "../components/Hero.jsx";
import { Destinations } from "../components/Destinations.jsx";
import { Testimonials } from "../components/Testimonials.jsx";

export function Home() {
  return (
    <>
      <Hero />
      <Destinations />
      <Testimonials />
    </>
  );
}