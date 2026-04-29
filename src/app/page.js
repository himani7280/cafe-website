
import BestDeal from "./(client)/home/BestDeal";
import Dishes from "./(client)/home/Dishes";
import Hero from "./(client)/home/Hero";
import MeetChef from "./(client)/home/MeetChef";
import Moments from "./(client)/home/Moments";
import Offer from "./(client)/home/Offer";
import OurSuccess from "./(client)/home/OurSuccess";
import Reserved from "./(client)/home/Reserved";
import Stats from "./(client)/home/Stats";
import Testimonial from "./(client)/home/Testimonial";
import WhyChoose from "./(client)/home/WhyChoose";

export default function Home() {
  return (
    <main className="relative">
        <Hero />
      <OurSuccess />
      <BestDeal />
      <Dishes />
      <MeetChef />
      <WhyChoose />
      <Moments />
      <Stats />
      <Offer />
      <Testimonial />
      <Reserved />
      </main>
  );
}