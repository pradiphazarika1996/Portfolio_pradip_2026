import About from "@/components/About/About";
import BackToTop from "@/components/BackToTop/BackToTop";
import Footer from "@/components/common/Footer/Footer";
import Header from "@/components/common/Header/Header";
import Contact from "@/components/Contact/Contact";
import Experience from "@/components/Experience/Experience";
import Hero from "@/components/Hero/Hero";
import Project from "@/components/Projects/Project";
import Skill from "@/components/Skill/Skill";
import Stats from "@/components/Stats/Stats";
import TechStack from "@/components/TechStack/TechStack";
const Home = () => {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <About />
        <Skill />
        <Stats />
        <TechStack />
        <Project />
        <Experience />
        <Contact />
      <BackToTop />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
