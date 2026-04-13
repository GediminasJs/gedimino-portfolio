import vue from "../../assets/images/vue.png";
import expressjs from "../../assets/images/expressjs.png";
import mysql from "../../assets/images/mysql.png";

export default () => (
  <>
    <h3>Kita asmeninė programavimo patirtis</h3>
    <p>
      Turiu ne tik tvirtus pagrindus dirbant su HTML, CSS ir React, bet ir
      papildomos patirties naudojant Vue.js bei Express.js.
    </p>
    <article className="flex flex-col gap-10">
      <h2 className="mt-10">Vue.js</h2>
      <div className="flex items-center gap-8">
        <img src={vue} alt="Vue.js logotipas" className="png w-[160px] " />
        <p>
          Su Vue.js kūriu interaktyvias ir dinamiškas vartotojo sąsajas. Turiu
          patirties dirbant su komponentais, būsenos valdymu bei duomenų
          susiejimu (fetch). Taip pat su Vue.js dažniausiai naudoju ir Tailwind
          CSS, kuris padeda svetainei pritaikyti stilistiką. Be to, šis puslapis
          ir yra sukurtas naudojant Tailwind CSS.
        </p>
      </div>
      <h2 className="mt-10">Express.js</h2>
      <div className="flex items-center gap-8">
        <p>
          Naudodamas Express.js kūriu serverio pusės aplikacijas. Suprantu
          maršrutizavimą (routing), middleware naudojimą bei darbą su
          užklausomis ir atsakymais. Turiu patirties jungiant backend su
          frontend dalimi (daugiausiai su Vue.js). Šiuo metu mokinuosi Message
          Queue (RabbitMQ) sistemą pritaikyti serverio pusėje.
        </p>
        <img
          src={expressjs}
          alt="Express.js logotipas"
          className="png w-[300px] "
        />
      </div>
      <h2 className="mt-10">Duomenų bazės (MySQL)</h2>
      <div className="flex items-center gap-8">
        <img src={mysql} alt="MySQL logotipas" className="png w-[200px] " />
        <p>
          Turiu patirties dirbant su MySQL duomenų baze: kuriant lenteles,
          rašant SQL užklausas (SELECT, INSERT, UPDATE, DELETE) bei jungiant
          duomenų bazę su serverio aplikacijomis. Suprantu pagrindinius duomenų
          modeliavimo principus ir duomenų saugojimo struktūras.
        </p>
      </div>
    </article>
  </>
);
