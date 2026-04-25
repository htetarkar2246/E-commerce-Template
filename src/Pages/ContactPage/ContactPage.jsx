import ContactForm from "../../components/ContactForm/ContactForm"
import Footer from "../../components/Footer/Footer"
import Nav from "../../components/Nav/Nav"
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop"
import "./ContactPage.css"

function ContactPage() {
  return (
    <>
        <Nav/>
        <div id="contact-container">
            <ContactForm/>
            <Footer/>
        </div>
        <ScrollToTop/>
    </>
  )
}

export default ContactPage