import Navbar from "../common/Navbar";
import "../../css/Contact.css"
import ContactForm from "./ContactForm";
import Faq from "./Faq";
import Footer from "../common/Footer";

const Contact=()=>{
    return(<>
    <Navbar/>
    <div className="hero-section">
        <h1 className="hero-title">Contact Us</h1>
        <p className="hero-description">
          We're here to help. Reach out to us with any questions or concerns.
        </p>
      </div>

    <ContactForm/>
    <Faq/>
    <Footer/>
    </>)
}
export default Contact;