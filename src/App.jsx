import Header from "./header/Header"
import Hero from "./hero/Hero"
import "./service/service.css";
import Services from "./service/Service"
import img3 from "../src/assets/img3.jpg"
import img4 from "../src/assets/img4.jpg"
import img5 from "../src/assets/img5.jpg"
import img6 from "../src/assets/img6.jpg"
import Comment from "./comment/Comment";
import Footer from "./footer/Footer";


function App(){

  return <>
  
  <Header/>
  <Hero/>
  <div className="sawiro">
  <Services image={img3} title={"Teath whitening"} descrip={"Brighten your smile with our safe whitening treatments."} />
  <Services image={img4} title={"Dental Implants"} descrip={"Replace missing teeth with high-quality dental implants."} />
  <Services image={img5} title={"Braces & Orthodontics"} descrip={"Correct misaligned teeth with modern braces and orthodontics."} />
  <Services image={img6} title={"Tooth Extraction"} descrip={"Removing a damaged or painful tooth to prevent further problems."} />

  </div>

  <Comment/>
  <Footer/>
  </>
}

export default App