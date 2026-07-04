import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Prueba from './sections/Prueba';
import Capacidades from './sections/Capacidades';
import Destacados from './sections/Destacados';
import Grafo from './sections/Grafo';
import Metodo from './sections/Metodo';
import Contacto from './sections/Contacto';

export default function App() {
  return (
    <div className="relative">
      <Nav />
      <main>
        <Hero />
        <Prueba />
        <Capacidades />
        <Destacados />
        <Grafo />
        <Metodo />
        <Contacto />
      </main>
    </div>
  );
}
