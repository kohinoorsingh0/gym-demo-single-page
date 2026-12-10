import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Why from "@/components/Why";
import Programs from "@/components/Programs";
import Trainers from "@/components/Trainers";
import BeforeAfter from "@/components/BeforeAfter";
import Plans from "@/components/Plans";
import BMICalculator from "@/components/BMICalculator";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import TrialForm from "@/components/TrialForm";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <Why />
      <Programs />
      <Trainers />
      <BeforeAfter />
      <Plans />
      <BMICalculator />
      <Gallery />
      <Reviews />
      <TrialForm />
      <FinalCTA />
    </>
  );
}
