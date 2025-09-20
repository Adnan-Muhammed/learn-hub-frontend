import Navbar from "../../components/layout/Header/Navbar";
import Footer from "../../components/layout/Footer/Footer";
import Hero from "./Hero";
import CoursesSection from "./CoursesSection";
import Testimonials from "./Testimonials";

function Home() {
  return (
    <>
      <Navbar />
      <div>
        <Hero />
        <CoursesSection />
        <Testimonials />
      </div>
      <Footer />
    </>
  );
}

export default Home;