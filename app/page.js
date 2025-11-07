import ButtonRound from "@/components/Buttons/ButtonRound";
import Hero from "@/components/Hero/Index";
import HomeTabs from "@/components/HomeTabs";
import Intro from "@/components/Intro";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="pb-med">
        <Intro className="text-center">
          <h2>Welcome</h2>
          <p>First, we need you to answer a few questions to make sure we can get you the help you need. If you're already a MORE THAN customer, please make sure you have your policy number to hand.</p>
        </Intro>
      </div>
      <HomeTabs />
    </>
  );
}
