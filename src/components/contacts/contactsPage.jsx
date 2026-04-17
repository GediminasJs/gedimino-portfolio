import dc from "../../assets/images/dc.svg";
import fb from "../../assets/images/fb.svg";
import insta from "../../assets/images/insta.svg";
import Contacts from "../footer/contacts";

export default () => (
  <>
    <div className="h-[200px]"></div>
    <Contacts />
    <p className="mt-10 text-xl mb-6">
      Taip pat mane sekti galite socialiniuose tinkluose:
    </p>
    <div className="flex justify-center gap-6">
      <a className="link" href="https://facebook.com">
        <img src={fb} alt="Facebook logotipas" className="png" />
      </a>
      <a className="link" href="https://instagram.com">
        <img src={insta} alt="Instagram logotipas" className="png" />
      </a>
      <a className="link" href="https://discord.com">
        <img src={dc} alt="Discord logotipas" className="png" />
      </a>
    </div>
  </>
);
