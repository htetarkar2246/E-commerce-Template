import "./HomePage.css"
import Nav from "../../components/Nav/Nav"
import HeroSection from "../../components/HeroSection/HeroSection"
import SpecialOffers from "../../components/SpecialOffers/SpecialOffers"
import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts"
import Footer from "../../components/Footer/Footer"
import Service from "../../components/Service/Service"
import FAQsection from "../../components/FAQsection/FAQsection"
import AboutUs from "../..//components/AboutUs/AboutUs"
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop"


function HomePage() {
  return (
      <div id="home">
        <Nav/>
        <HeroSection/>
        <SpecialOffers/>
        <div className="bg-color-bg">
          <FeaturedProducts/>
        </div>
        <br></br>
        <h1 id="service-heading" className="text-center">Our Services</h1>
        <br></br>
        <p id="tag-line" className="text-center p-2">Empowering Your Journey, One Solution at a Time.</p>
        <Service/>
        <FAQsection/>
        <AboutUs/>
        <Footer/>
        <ScrollToTop/>
      </div>
  )
}

export default HomePage