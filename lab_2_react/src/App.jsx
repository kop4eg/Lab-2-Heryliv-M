import Header from './components/Header';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Languages from './components/Languages';
import References from './components/References';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Skills />
        <Education />
        <Experience />
        <Languages />
        <References />
      </main>
      <Footer />
    </div>
  );
}

export default App;