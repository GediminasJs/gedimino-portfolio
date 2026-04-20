import Contacts from "./contacts";
import image from "../../assets/images/web-development.jpg";

export default () => (
  <>
    <footer className="relative p-12 border-t-4 border-orange-600">
      <div
        style={{
          backgroundImage: `url(${image})`,
          backgroundPosition: "2000px",
        }}
        alt="Web development image"
        className="w-screen bg-cover h-full absolute left-0 top-0 opacity-30 -z-10"
      ></div>
      <Contacts />
    </footer>
  </>
);
