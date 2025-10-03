import { Link } from "react-router-dom";

const Winner = () => {
  return (
    <div className="gameOver">
      <div className="content">
        <h2 className="title">Winner</h2>
        <div className="btn">
          <Link className="map" to={"/level2"}>
            Level 2
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Winner;
