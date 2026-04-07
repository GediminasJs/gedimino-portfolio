import { useState } from "react";
import Navbar from "./navbar";

export default () => {
  const [toggleNav, setToggleNav] = useState(true);

  return (
    <>
      <header>
        <h1>Portfolio</h1>
        {toggleNav ? <Navbar /> : ""}
        <button onClick={() => setToggleNav(!toggleNav)}>
          {toggleNav ? "Rodyti" : "Slėpti"} navigaciją
        </button>
      </header>
    </>
  );
};
