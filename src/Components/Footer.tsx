import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <Link className="map" to={"/level"}>
            Map
          </Link>
          <button className="restat" onClick={() => window.location.reload()}>
            Restart
          </button>
          <h2 className="me">M.Gunel</h2>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
