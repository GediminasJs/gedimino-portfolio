import { useState } from "react";
import "./App.css";
import About from "./components/about";
import Contacts from "./components/contacts";
import Header from "./components/header";
import Home from "./components/home";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <main>
        <Home />
        <About />
        <Contacts />
      </main>
    </>
  );
}

export default App;
