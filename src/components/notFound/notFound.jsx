import { Link } from "react-router-dom";

export default () => (
  <>
    <h1 className="bg-red-500 font-bold py-20 mt-[200px]">404</h1>
    <h2 className="my-10">Deja, tokio puslapio nėra.</h2>
    <Link to="/">Grįžti į pagrindinį puslapį</Link>
  </>
);
