import { useState } from "react";
import "./index.css";
import Footer from "./components/footer/footer";
import Home from "./components/home/home";
import Header from "./components/header/header";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NotFound from "./components/notFound/notFound";
import About from "./components/about/about";
import Experience from "./components/experience/experience";
import ContactsPage from "./components/contacts/contactsPage";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/apie" element={<About />} />
            <Route path="/kita-patirtis" element={<Experience />} />
            <Route path="/kontaktai" element={<ContactsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
