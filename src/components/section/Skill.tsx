import { type SkillProps } from "@/util/portfolioData";

function Skill({ data }: { data: SkillProps }) {
  const editedData = Object.entries(data);

  return (
    <div className="grid grid-cols-[minmax(30%,1fr)_minmax(60%,1fr)] gap-2">
      <div className="col-start-1 col-end-2 grid grid-rows-6 gap-2 items-center">
        {editedData.map((e) => (
          <p key={e[0]} className="row-span-2 capitalize">
            {e.slice(0, 1)}
          </p>
        ))}
      </div>
      <div className="col-start-2 col-end-3 grid grid-rows-6 gap-1 items-center">
        {editedData.map((e) => (
          <p key={e[1][0]} className="row-span-2 text-start capitalize">
            {e.slice(1).toString().split(",").join(", ")}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Skill;
