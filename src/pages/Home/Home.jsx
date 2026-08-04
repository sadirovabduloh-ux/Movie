import { Hero } from "./Hero/Hero";
import { Trends } from "./Trends/Trends";
import { Movies } from "./Movies/Movies";
import { Banner } from "./Banner/Banner";
import { Series } from "./Series/Series";
import { Pricing } from "./Pricing/Pricing";
import { Collection } from "./Collection/Collection";
import { ContinueWatching } from "./ContinueWatching/ContinueWatching";
import { Charactors } from "./Charactors/Charactors";
import { Kids } from "./Kids/Kids";
import { Studioos } from "./Footer/Studioos";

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
        <Collection />
        <ContinueWatching />
        <Charactors />
        <Kids />
        <Studioos />
      </div>
    </>
  );
}
