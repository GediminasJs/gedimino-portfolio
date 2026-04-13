import { useState } from "react";
import tree from "../../assets/images/tree.png";

export default () => {
  const [height, setHeight] = useState(0);

  return (
    <>
      <article>
        <h2>Apie mane</h2>
        <ul>
          <li>
            Esu web programuotojas, kuriantis modernias ir patogias naudoti
            svetaines bei aplikacijas.
          </li>
          <li>
            Turiu patirties dirbant su HTML, CSS ir JavaScript, kuriant
            modernias bei interaktyvias vartotojo sąsajas.
          </li>
          <div className="h-[435px] my-10 overflow-hidden">
            <h3>Interaktyvumas: Keisti medžio aukštį</h3>
            <input
              onInput={(e) => setHeight(e.target.value)}
              type="range"
              max={365}
              name="height"
              value={height}
            />
            <img
              src={tree}
              alt="Medis"
              className="png mx-auto"
              style={{ marginTop: height + "px" }}
            />
          </div>
          <li>
            Taip pat dirbu su React ir Vue frameworkais, leidžiančiais
            efektyviai kurti dinamiškas web aplikacijas.
          </li>
          <li>
            Nuolat gilinu žinias ir siekiu pritaikyti geriausias praktikas savo
            projektuose.
          </li>
        </ul>
      </article>
    </>
  );
};
