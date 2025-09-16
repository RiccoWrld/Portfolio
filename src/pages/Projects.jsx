import "../css/Projects.css";
import ProjectsCard from "../components/ProjectsCard.jsx";
import crewmatesImg from "../assets/Crewmates_Img.png";
import pokemonGIF from "../assets/pokemon.gif";
import disscussionGIF from "../assets/disscussionGIF.gif";
import OpGif03 from "../assets/OP_about_me03.gif"

const Projects = () => {
  return (
    <div>
      <h1 className="projects-header">Projects</h1>
      <div className="projects-container">
        <ProjectsCard
          projIMG={crewmatesImg}
          projTitle="Crewmates"
          projDesc="Built a full-stack application with Supabase to manage crewmate data, implementing CRUD operations to create, update, and delete information efficiently."
          proj_link="https://github.com/RiccoWrld/Crewmates"
        />
        <ProjectsCard
          projIMG={pokemonGIF}
          projTitle="Data Dashboard"
          projDesc="Developed a Pokémon data dashboard using APIs to fetch and visualize data, including search and filter features, interactive charts, and unique links for each Pokémon profile."
          proj_link="https://github.com/RiccoWrld/Data_Dashboard_02"
        />
        <ProjectsCard
          projIMG={disscussionGIF}
          height={100}
          projTitle="Discussion Board"
          projDesc="Created a discussion board platform allowing users to post, edit, delete, upvote, and comment, enhancing user interaction and engagement."
          proj_link="https://github.com/RiccoWrld/DiscussionBoard"
        />
        <ProjectsCard
          projIMG={OpGif03}
          projTitle="Portfolio Website"
          projDesc={"Personal portfolio website built with React to showcase projects and skills, featuring a responsive design and interactive elements."}
          proj_link="" />
      </div>
    </div>
  );
};

export default Projects;
