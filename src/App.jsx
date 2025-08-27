
import '@/styles/App.css';
import Button from "./components/UI/Button";
import Card from './components/UI/Card';
import Navbar from "./components/layouts/Navbar";
import Footer from './components/layouts/Footer';
import SectionTitle from './components/common/SectionTitle';
import HeroSection from './components/common/HeroSection';
function App() {
  return (
    <div>
       <Navbar/>

       <HeroSection/>

      <SectionTitle />
         <div className="flex flex-col gap-4 items-center justify-center min-h-screen bg-gray-100">
             <h2 className='text-3xl'>Buttons </h2>
      <Button variant="primary">Primary Button</Button>
      <Button variant="outline">Outline Button</Button>
      <Button disabled>Disabled Button</Button>
    </div>
                   
     <div className="flex flex-col gap-4 items-center justify-center min-h-screen bg-gray-100">
        <h2 className='text-3xl'>Card </h2>
         <Card/>
          <Card/>
              </div>
     <Footer/>
    </div>
  )
}

export default App
