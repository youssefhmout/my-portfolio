import logo from '../assets/hmout.png'
import cv from '../assets/Youssef.cv.pdf'
import { Link } from 'react-router-dom';
import '../styles/Hero.css'
import { useState, useEffect } from "react";
import { FaInstagramSquare } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { FiDownload } from "react-icons/fi";
const Hero = () => {
  const text = "Full Stack Developer";
  const [display, setDisplay] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = deleting ? 80 : 150;

    const interval = setInterval(() => {
      if (!deleting) {

        setDisplay(text.slice(0, index + 1));
        setIndex((prev) => prev + 1);

        if (index === text.length) {
          setTimeout(() => setDeleting(true), 1000);
        }
      } else {

        setDisplay(text.slice(0, index - 1));
        setIndex((prev) => prev - 1);

        if (index === 0) {
          setDeleting(false);
        }
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, [index, deleting, text]);

  return (
    <article className='Hero'>
      <div className="Profil">
        <img src={logo} alt="logo" />
      </div>

      <div className="details">
        <h5>Hi, I'm</h5>
        <h1>Youssef Hmout</h1>
        <h3>
          And I'm a <span>{display}<span className="content-writing">|</span></span>
        </h3>
        <p>
          I have strong skills in front-End development, Back-End development,
          Database management , and creating reliable and scalable APIs.
        </p>
        <div className='CV'>
          <Link to='/Contact' className='contact-me'>Contact me</Link>
          <a href={cv} download={cv} className='Download'>Download CV <FiDownload /></a>
        </div>
        <div className='social-media'>
          <a href="mailto:youssefhmout212@gmail.com"><SiGmail  className='gmail'/></a>
          <a href="#"><FaLinkedin  className='linkedlen'/></a>
          <a href="#"><FaGithubSquare  className='github'/></a>
          <a href="#"><FaInstagramSquare  className='instagram'/></a>
        </div>
      </div>
    </article>
  );
};

export default Hero;
