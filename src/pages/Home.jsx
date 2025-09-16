import Hero from "../assets/HeroImg.png";
import "../css/Home.css";

const Home = () => {
  return (
    <div className="home-header">
      <img className="hero-img" src={Hero} alt="Photo of Ricco" />
      <div>
        <h3 className="welcome">Welcome to my portfolio.</h3>
        <h1 className="name">I'm Ricardo Beale.</h1> 
        <br></br>
      </div>
    </div>
  );
};
export default Home;
