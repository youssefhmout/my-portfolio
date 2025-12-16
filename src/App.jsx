import Navbar from "./components/Navbar";
import Hero from "./Portfolio/Hero";
import About from "./Portfolio/About";
import Skills from "./Portfolio/Skills";
import Projects from "./Portfolio/Projects";
import ContactForm from "./Portfolio/Contact";
const App = ()=>{
    return(
        <>
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <ContactForm/>
        </>
    )
}
export default App ;