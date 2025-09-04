import Buttton from "@/components/Buttton";
import Card from "@/components/Card";
import Cta from "@/components/Cta";
import Feature from "@/components/Feature";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import OurTeam from "@/components/OurTeam";

export default function Home() {
  return (
    <div className="">
      <Header />
      <Card title="Apple Watch" description="Apple watches thats matter" />
      <div className="flex gap-4 m-4">
        <Buttton title="Download" color="red" />
        <Buttton title="Get Started" color="green" />
      </div>
      <HeroSection />
      <Feature />
      <OurTeam />
      <Cta />
    </div>
  );
}
