import gym from "../assets/gym.png";
import portfolio from "../assets/portfolio.png";
import xo from "../assets/xo.png";
import calculator from "../assets/calculator.png";

import "../styles/Projects.css";

const Projects = () => {
  const myprojects = [
    {
      name: "Calculator",
      languages: ["html", "css", "js"],
      image: calculator,
      lien: "",
    },
    {
      name: "Game-OX",
      languages: ["html", "css", "js"],
      image: xo,
      lien: "",
    },
    {
      name: "Gym-Management",
      languages: ["php", "css", "sql"],
      image: gym,
      lien: "",
    },
    {
      name: "Portfolio",
      languages: ["React js", "css", "html"],
      image: portfolio,
      lien: "",
    },
  ];

  return (
    <section className="projects" id="Projects">
      <h1>Projects</h1>
      <div className="content-projects">
        {myprojects.map((pro) => (
          <div className="card-projects">
            <img src={pro.image} alt={pro.name} />
            <div className="name">{pro.name}</div>
            <div>
              {pro.languages.map((l) => (
                <span>#{l} </span>
              ))}
            </div>
            <a href={pro.lien}>See Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Projects;
