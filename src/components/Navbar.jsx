import { useState } from "react";
import { Link } from "react-scroll";
import '../styles/Header.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="Header">
      <h2 className="Logo">HM<span>OUT</span></h2>

      <div className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </div>

      <ul className={open ? "nav-list open" : "nav-list"}>
        <li>
          <Link to="About" smooth={true} duration={600} spy={true} activeClass="active-link" onClick={() => setOpen(false)}>
            About
          </Link>
        </li>
        <li>
          <Link to="Skills" smooth={true} duration={600} spy={true} activeClass="active-link" onClick={() => setOpen(false)}>
            Skills
          </Link>
        </li>
        <li>
          <Link to="Projects" smooth={true} duration={600} spy={true} activeClass="active-link" onClick={() => setOpen(false)}>
            Projects
          </Link>
        </li>
        <li>
          <Link to="Contact" smooth={true} duration={600} spy={true} activeClass="active-link" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </li>
      </ul>
    </header>
  );
};

export default Navbar;
