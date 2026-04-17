import { useState } from "react";
import image from "../../assets/images/web-development.jpg";

export default () => {
  const [letter, setLetter] = useState("");

  return (
    <>
      <article>
        <h2>Pagrindinis</h2>
        <h3 className="my-10">Gediminas</h3>
        <div className="flex justify-center items-center gap-[20%]">
          <img src={image} alt="Web development image" />
          <aside className="*:text-2xl/10">
            <p>
              Esu web programuotojas, kuriantis modernias ir patogias naudoti
              svetaines bei aplikacijas.
            </p>
            <p className="mt-8">
              Specializuojuosi front-end kūrime, dirbu su naujausiomis
              technologijomis, siekdamas užtikrinti greitą veikimą ir gerą
              vartotojo patirtį.
            </p>
          </aside>
        </div>
      </article>
      <p className="mt-20 mb-10">
        Pavyzdžiui, rašant šį laišką, tuo pačiu integruojama ir HTML, ir JS
        logika:
      </p>
      <section className="flex justify-between w-3/5 mx-auto">
        <textarea
          onInput={(e) => setLetter(e.target.value)}
          name=""
          id=""
          placeholder="Laiškas..."
          className="p-2 w-[300px]"
        ></textarea>
        <div
          className="w-[300px] h-[400px] bg-yellow-100 border-4 border-yellow-800 text-2xl font-bold relative break-words p-6"
          style={{ fontFamily: "Mea Culpa" }}
        >
          {letter}
          <span className="absolute bottom-0 left-4">
            Žodžių: {letter.trim().split(/\s+/).length - 1}, Raidžių:{" "}
            {letter.replace(/\s/g, "").length}
          </span>
        </div>
      </section>
    </>
  );
};
