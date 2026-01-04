import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import "./index.css"
import Serach from "./components/Serach"
import Eventbox from "./components/Eventbox"
import Dummy from "./components/Dummy"
import Footer from "./components/Footer"
function App() {
  
  return (
    <>
      <Navbar/>
      <Hero/>
      <Serach/>
      <div className="eventbox">
        <Eventbox
         title="Free HTML course"
         date="Date:3 jan 2026"
         Location="Location:Islamabad"
         description="with this course you are begginer and first step in web development"
         />
         <Eventbox
         title="Free CSS course"
         date="Date:3 jan 2026"
         Location="Location:Islamabad"
         description="with this course you are begginer and first step in web development"
         />
         <Eventbox
         title="Free JS course"
         date="Date:3 jan 2026"
         Location="Location:Islamabad"
         description="with this course you are begginer and first step in web development"
         />
      </div>
      <Dummy/>
      <Footer/>
    </>
  )
}

export default App
