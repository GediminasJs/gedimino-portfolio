import Contacts from "../footer/contacts";
import fb from "../../assets/images/fb.svg";
import insta from "../../assets/images/insta.svg";
import dc from "../../assets/images/dc.svg";

export default () => (
  <>
    <div className="h-[200px]"></div>
    <Contacts />
    <p className="mt-10 text-xl mb-6">
      Taip pat mane sekti galite socialiniuose tinkluose:
    </p>
    <div className="flex justify-center gap-6 *:w-12 *:cursor-pointer">
      <img src={fb} alt="Facebook logotipas" className="png hover:scale-110" />
      <img
        src={insta}
        alt="Instagram logotipas"
        className="png hover:scale-110"
      />
      <img src={dc} alt="Discord logotipas" className="png hover:scale-110" />
    </div>
  </>
);
