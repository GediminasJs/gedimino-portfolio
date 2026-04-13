import { Link } from "react-router-dom";

export default () => (
  <>
    <nav>
      <h3>Navigacija</h3>
      <div className="space-x-3">
        <Link to="/">Pagrindinis puslapis</Link>
        <Link to="/apie">Apie mane</Link>
        <Link to="/kita-patirtis">Kita patirtis</Link>
        <Link to="/kontaktai">Kontaktai</Link>
      </div>
    </nav>
  </>
);
