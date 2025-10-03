import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { resetTimer } from "../redux/reducSlice";

const GameOver = () => {
const dispach = useDispatch()
  return (
    <div className="gameOver">
      <div className="content">
        <h2 className="title">Game Over </h2>
        <div className="btn">
          <button className="restat" onClick={()=>dispach(resetTimer())}>Restart</button>
          <Link className="map" to={"/level"}>
            Map
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GameOver;
