import { useState } from "react";
import Navbar from "./navbar";

export default () => {
  const [toggleNav, setToggleNav] = useState(true);

  return (
    <>
      <header>
        <h1 className="mb-4">Portfolio</h1>
        <div className="flex justify-center items-center gap-4 mb-3">
          <h3>Navigacija</h3>
          <button onClick={() => setToggleNav(!toggleNav)}>
            {toggleNav ? "Slėpti" : "Rodyti"} navigaciją
          </button>
        </div>
        {toggleNav ? <Navbar /> : ""}
      </header>
    </>
  );
};
