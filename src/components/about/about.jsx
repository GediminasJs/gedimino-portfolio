import { useState } from "react";
import tree from "../../assets/images/tree.png";

export default () => {
  const [height, setHeight] = useState(365);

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
            <label htmlFor="tree">Žemas</label>
            <input
              onInput={(e) => setHeight(e.target.value)}
              type="range"
              max={365}
              name="height"
              value={height}
              className="w-60 mx-2"
              id="tree"
            />
            <label htmlFor="tree">Aukštas</label>
            <img
              src={tree}
              alt="Medis"
              className="png h-[340px] mx-auto"
              style={{ marginTop: Math.abs(height - 365) + "px" }}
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
