import "../style/Footer.css";
import { 
  FaGithub, 
  FaLinkedinIn, 
  FaInstagram, 
  FaYoutube, 
  FaEnvelope 
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      
      {/* LEFT SIDE - SOCIAL ICONS */}
      <div className="footer-left">

        <a
    href="https://github.com/shreya-mad"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="icon-box"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/shreya-madeshiya-5064091b0/"
    target="_blank"
    className="icon-box"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedinIn />
  </a>

  <a
    href="https://www.instagram.com/smadeshiya598"
    target="_blank"
    className="icon-box"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram />
  </a>

  <a
    href="mailto:smadeshiya12345@gmail.com"
    className="icon-box"
    aria-label="Email"
  >
    <FaEnvelope />
  </a>

  <a
    href="https://www.youtube.com/@world_paws"
    target="_blank"
    rel="noopener noreferrer"
    className="icon-box"
    aria-label="YouTube"
  >
    <FaYoutube />
  </a>
      </div>

      {/* RIGHT SIDE - COPYRIGHT */}
      <div className="footer-right">
        © Shreya Madeshiya. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;
