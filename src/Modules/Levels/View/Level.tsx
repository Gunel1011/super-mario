import { Link } from "react-router-dom";
import pageList from "../../../constant/pageList";

const Level = () => {
  return (
    <section className="level">
      <div className="container">
        <div className="row">
          <h2 className="title">Level</h2>
          <div className="levelBoxs">
            {pageList
              .filter((page) => page.for_leavel)
              .map((item) => (
                <Link className="levelBox" to={item.path}>
                  {item.title}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Level;
