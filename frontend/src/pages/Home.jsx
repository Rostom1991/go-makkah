import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SectionOne from "../components/SectionOne";
import SectionTwo from "../components/SectionTwo";
import SectionThree from "../components/SectionThree";
import Subscribe from "../components/Subscribe";
import Cards from "../components/Cards";

function Home() {
  return (
    <div>
      <Hero />
      <SectionOne />
      <SectionTwo />
      <SectionThree />
      <Subscribe />
      <Cards />
    </div>
  );
}

export default Home;
