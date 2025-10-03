import { Link } from "react-router-dom";
import mario from "../../../assets/img/mario.png";

const Home = () => {
  
  return (
    <section className="home">
      <div className="container">
        <div className="row">
          <div className="home-content">
            <h1 className="mario">
              <img src={mario} alt="mario_title_img" />
            </h1>
            <Link to={"/level"} className="btn">
              Start
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
