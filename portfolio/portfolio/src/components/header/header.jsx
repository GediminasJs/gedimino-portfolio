import { useState } from "react";
import Navbar from "./navbar";

export default () => {
  const [toggleNav, setToggleNav] = useState(true);

  return (
    <>
      <header className="h-[243px]">
        <h1 className="mb-4">Portfolio</h1>
        {toggleNav ? <Navbar /> : ""}
        <button onClick={() => setToggleNav(!toggleNav)}>
          {toggleNav ? "Slėpti" : "Rodyti"} navigaciją
        </button>
      </header>
    </>
  );
};
