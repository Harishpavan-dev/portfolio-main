import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Services from "./components/Services";
import AnimatedBackground from "./components/ui/AnimatedBackground";

const App = () => {
  return (
    <div className="relative min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Global Animated Background */}
      <AnimatedBackground />

      {/* Skip to Content Link */}
      <a href="#main-content" className="skip-to-content focus-neon">
        Skip to main content
      </a>

      <Header />
      <main id="main-content">
        <Home />
        <About />
        <Services />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
