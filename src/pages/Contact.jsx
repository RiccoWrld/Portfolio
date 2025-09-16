import { useState } from "react";
import emailjs from "emailjs-com";
import op_gif_05 from "../assets/OP_contact_05.gif";
import github_icon from "../assets/github.png";
import ln_icon from "../assets/linkedin.png";
import "../css/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_e3i6rxc", // <-- replace with your EmailJS service ID
        "template_8hi7pex", // <-- replace with your EmailJS template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "HULHdjyw3UhyKxI-b" // <-- replace with your EmailJS public key
      )
      .then(
        (result) => {
          console.log("Email sent:", result.text);
          alert("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error("Error sending email:", error.text);
          alert("Failed to send message. Try again later.");
        }
      );
  };

  return (
    <div className="contact-page">
      <h1 className="contact-header">Contact Me</h1>
      <div className="contact-container">
        <img src={op_gif_05} alt="One Piece Gif" className="contact-img" />
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" className="submit-btn">
            Send
          </button>
        </form>
        <div className="contact-info">
          <div className="contact-email">
            <h2>Personal Email: </h2>
            <p>1lulricco@gmail.com</p>
          </div>

          <div className="contact-location">
            <h2>Located In: </h2>
            <p>Sliver Springs, MD 20901</p>
          </div>

          <div className="contact-links">
            <a href="https://github.com/RiccoWrld" target="_blank">
              <img
                src={github_icon}
                alt="github icon"
                className="github-icon"
              />
            </a>
            <a
              href="https://www.linkedin.com/in/ricardo-beale-0101b7281"
              target="_blank"
            >
              <img
                src={ln_icon}
                alt="linkedin icon"
                className="linkedin-icon"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
