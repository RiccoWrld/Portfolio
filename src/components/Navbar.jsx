import { Link } from "react-router-dom";
import "./Navbar.css";
import home_icon from "../assets/home_icon.png";
import project_icon from "../assets/project_icon.png";
import about_icon from "../assets/about_icon.png";
import contact_icon from "../assets/contact_icon.png";
import op_pfp from "../assets/navbar_pfp.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <img src={op_pfp} alt="NavBar-pfp" className="navbar-pfp" height="60" />

      <div className="navbar-links">
        <Link to="/">
          <img src={home_icon} alt="home icon" className="nav-icon" /> 
          Home
        </Link>
        <Link to="/about">
          <img src={about_icon} alt="about icon" className="nav-icon" />
          About
        </Link>
        <Link to="/projects">
          <img src={project_icon} alt="project icon" className="nav-icon" />
          Projects
        </Link>
        <Link to="/contact">
          <img src={contact_icon} alt="contact icon" className="nav-icon" />
          Contact
        </Link>
      </div>
    </nav>
  );
};
export default Navbar;
