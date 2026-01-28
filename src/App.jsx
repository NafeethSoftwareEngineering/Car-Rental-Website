import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import CarDetails from "./Components/Car_details/CarDetails";
import Title from "./Components/Title/Title";
import OurCars from "./Components/OurCars/OurCars";
import Revolution from "./Components/Revolution/Revolution";
import Feedback from "./Components/Feedback/Feedback";
import Footer from "./Components/Footer/Footer";
import Gallery from "./Components/Gallary/Gallery";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <CarDetails />
      <Title
        title="Our Cars"
        subTitle="Premium cars that combine comfort, performance, and style"
      />
      <OurCars />
      <Title
        title="Cars Revolution"
        subTitle="Driving the future with innovation, performance, and smart mobility"
      />
      <Revolution />
      <Title
        title="About Feedback"
        subTitle="What our customers say about their driving experience"
      />
      <Feedback />
      <Title
        title="Our Gallery"
        subTitle="Explore our car gallery showcasing sleek designs and modern performance."
      />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
