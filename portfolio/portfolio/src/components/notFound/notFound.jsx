import { Link } from "react-router-dom";

export default () => (
  <>
    <h1 className="bg-red-500 font-bold py-20">404</h1>
    <p>Deja, tokio puslapio nėra.</p>
    <Link to="/">Grįžti į pagrindinį puslapį</Link>
  </>
);
