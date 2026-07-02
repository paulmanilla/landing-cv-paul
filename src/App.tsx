import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Prueba from './sections/Prueba';
import Capacidades from './sections/Capacidades';
import Destacados from './sections/Destacados';
import MasTrabajo from './sections/MasTrabajo';
import Metodo from './sections/Metodo';
import About from './sections/About';
import Contacto, { Footer } from './sections/Contacto';

export default function App() {
  return (
    <div className="relative">
      <Nav />
      <main>
        <Hero />
        <Prueba />
        <Capacidades />
        <Destacados />
        <MasTrabajo />
        <Metodo />
        <About />
        <Contacto />
      </main>
      <Footer />
    </div>
  );
}
