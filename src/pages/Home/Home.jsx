import { Hero } from "./Hero/Hero";
import { Trends } from "./Trends/Trends";
import { Movies } from "./Movies/Movies";
import { Banner } from "./Banner/Banner";
import { Series } from "./Series/Series";
import { Pricing } from "./Pricing/Pricing";

export function Home() {
  return (
    <>
      <div>
        <Hero />
        <Trends />
        <Movies />
        <Banner />
        <Series />
        <Pricing />
      </div>
    </>
  );
}
