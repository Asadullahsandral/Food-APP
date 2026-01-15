import React from "react";
import Hero from "../components/Hero";
import Category from "../components/Category";
import BestSeller from "../components/BestSeller";
import NewsLetter from "../components/NewsLetter";

function Home() {
  return (
    <div>
      <Hero />
      <Category />
      <BestSeller />
      <NewsLetter />
    </div>
  );
}

export default Home;
