import { useState } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";

import { type ProjectProps } from "@/util/portfolioData";

function Project({ data }: { data: ProjectProps }) {
  const [projectIndex, setProjectIndex] = useState(0);

  const handlePrevCarousel = () => {
    setProjectIndex((prev) => {
      if (prev === 0) return data.length - 1;
      return prev - 1;
    });
  };

  const handleNextCarousel = () => {
    setProjectIndex((prev) => {
      if (prev === data.length - 1) return 0;
      return prev + 1;
    });
  };

  const handleSelectProject = (val: number) => {
    setProjectIndex(val);
  };

  return (
    <div className="flex relative pt-3 overflow-hidden group">
      {data.map((p) => (
        <div
          key={p.title}
          className="w-full h-60 shrink-0 grow-0 cursor-pointer"
        >
          <a href={p.link} target="_blank">
            <img
              src={p.imgPath.replaceAll("\\", "/")}
              alt={p.title}
              className="peer w-full h-full object-cover object-top transition-transform duration-500 ease-in-out"
              style={{ translate: `${-100 * projectIndex}%` }}
            />
            <article className="max-w-80 max-h-40 p-4 bg-(--clr-bg-100) rounded-sm flex-col absolute top-[50%] left-[50%] translate-[-50%] hidden peer-hover:flex">
              <h2 className="text-center font-bold">{p.title}</h2>
              <hr />
              <p className="text-sm">{data[projectIndex].desc}</p>
            </article>
          </a>
        </div>
      ))}

      <button
        onClick={handlePrevCarousel}
        className="h-60 absolute bottom-0 left-0 cursor-pointer hover:bg-(--clr-bg-60) hover:text-2xl focus-visible:text-2xl"
      >
        <FaAngleLeft className="w-8 aspect-square" />
      </button>
      <button
        onClick={handleNextCarousel}
        className="h-60 absolute bottom-0 right-0 cursor-pointer hover:bg-(--clr-bg-60) hover:text-2xl focus-visible:text-2xl"
      >
        <FaAngleRight className="w-8 aspect-square" />
      </button>

      <div className=" gap-0.5 absolute top-0 right-2 hidden group-hover:flex">
        {data.map((p, i) => (
          <button
            key={p.title}
            className={`w-6 h-1 border border-(--clr-text-40) rounded-xs cursor-pointer ${i === projectIndex && "bg-(--clr-text-80)"}`}
            onClick={() => handleSelectProject(i)}
          ></button>
        ))}
      </div>
    </div>
  );
}

export default Project;
