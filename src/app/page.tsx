
import { Hero } from "@/sections/Hero";
import { LogoTicker } from "@/sections/LogoTicker";
import { Testimonials } from "@/sections/Testimonials";
import { CallToAction } from "@/sections/CallToAction";
import { ProductShowcase } from "@/sections/ProductShowcase";
import Servic from "@/sections/Servic";


export default function Home() {
  return (
    <>
      <Hero />
      <Servic />
      <Testimonials />
      <CallToAction />
      <ProductShowcase />
        
    </>
  );
}
