import { useEffect } from "react";

import { useAppSelector } from "../redux/hook";
import { useDispatch } from "react-redux";
import { gameOver } from "../redux/reducSlice";

const GameHeder = () => {
  const time = useAppSelector((state) => state.counter.time);
  const coin = useAppSelector((state) => state.counter.score);
  const score = useAppSelector((state) => state.counter.scroetotal);
  const dispach = useDispatch();

  useEffect(() => {
    dispach(gameOver());
  }, [dispach]);

  return (
    <div className="gameHeader">
      <div className="container">
        <div className="row">
          <div className="center score">
            <h2>Score</h2>
            <p className="com">{score}</p>
          </div>
          <div className="center coins">
            <h2>Coins</h2>
            <p className="com">{coin}</p>
          </div>
          <div className="center world">
            <h2>World</h2>
            <p className="com">1-1</p>
          </div>
          <div className="center time">
            <h2>Time</h2>
            <p className="com">{time}</p>
          </div>
          <div className="center lives">
            <h2>Lives</h2>
            <p className="com">10</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameHeder;
