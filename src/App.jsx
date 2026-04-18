import "./index.css";
import { Features } from "./Components/Features";
import { Header } from "./Components/Header";
import { Hero } from "./Components/Hero";
import { About } from "./Components/About";
import { CTA } from "./Components/CTA";
import { Footer } from "./Components/Footer";

function App() {
  return (
    <div className="container">
      <Header />
      <Hero />
      <Features />
      <About />
      <CTA />
      <Footer /> 
    </div>
  );
}

export default App;
