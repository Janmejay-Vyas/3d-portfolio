import { MdFileDownload } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-content">
          <h2>
            Open to research collaborations, scientific discussions, and
            opportunities at the intersection of <span>AI and biology</span>.
          </h2>
          <a
            href="/Janmejay_Vyas_Resume(Academic).pdf"
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
            className="contact-resume-button"
          >
            <span>Download Resume</span>
            <MdFileDownload />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
