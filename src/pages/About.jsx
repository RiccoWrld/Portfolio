import "../css/About.css";
import Op_Gif_01 from "../assets/OP_about_me01.gif";
import op_gif_02 from "../assets/OP_about_me02.gif";
import op_gif_04 from "../assets/OP_about_me04.gif";

const About = () => {
  return (
    <div className="about-page">
      <h1 className="about-header">
        <b>About Me</b>
      </h1>

      <div className="about-top">
        <img
          src={Op_Gif_01}
          alt="about me gif"
          className="op-gif-01"
          height="200"
        />
        <div className="about-text">
          <p className="about-me">
            Hi, I'm Ricardo, an entry-level web developer and a senior at Morgan
            State University majoring in Computer Science. I am passionate about
            creating responsive and user-friendly web applications, and I enjoy
            learning new technologies to expand my skill set. Through my
            coursework and personal projects, I have developed a solid
            foundation in front-end development, and I am excited to contribute
            to innovative teams and grow as a developer.
          </p>
        </div>
      </div>

      <div className="about-middle">
        <p>
          My interest in coding began during my senior year of high school. I’ve
          always loved video games and building things, so I started exploring
          fields that connected those passions and that’s how I found
          programming. I initially began in software engineering but eventually
          discovered web development, where I quickly got hooked. What excites
          me most is the freedom to create and the limitless possibilities of
          what can be built. My goal is to become a full-stack web developer,
          and to support this journey, I’ve taken courses to strengthen both my
          foundation and skills in the field.
        </p>
        <img
          src={op_gif_02}
          alt="about me gif"
          height="250"
          className="op-gif-02"
        />
      </div>

      <div className="about-bottom">
        <img
          src={op_gif_04}
          alt="about me gif"
          height="250"
          className="op-gif-04"
        />
        <p>
          When I’m not coding, I enjoy gaming, watching anime, and exploring
          new technologies. Anime is one of my biggest passions you’ve probably
          noticed from the GIFs and images throughout this portfolio. If you
          couldn't tell <b>One Piece </b>
          is my favorite!
        </p>
      </div>
    </div>
  );
};

export default About;
