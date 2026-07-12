import { MdOutlineDateRange } from "react-icons/md";

import { type ExperienceProps } from "@util/portfolioData";

function Experience({ data }: { data: ExperienceProps }) {
  return (
    <div className="flex flex-col gap-8">
      {data.map((exp) => (
        <article key={exp.project} className="leading-(--lh-1p8)">
          <p className="text-lg font-bold capitalize">{exp.project}</p>
          <p className="flex items-center gap-2 text-(--clr-text-40)">
            <MdOutlineDateRange />
            {exp.date}
          </p>
          <p>Tech: {exp.tech.join(", ")}</p>
          <ul className="pl-5">
            {exp.desc.map((d) => (
              <li key={d} className="list-[circle]">
                {d}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export default Experience;
