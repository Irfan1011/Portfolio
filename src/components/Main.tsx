import PORTFOLIO_LISTS from "../util/portfolioData";
import About from "./section/About";
import Skill from "./section/Skill";
import Experience from "./section/Experience";
import Project from "./section/Project";
import Social from "./ui/Social";

function Main() {
  return (
    <section className="grid md:grid-cols-[minmax(20rem,25vw)_minmax(23rem,40vw)] place-content-center place-items-center font-(--ft-league) bg-(--clr-bg-100) text-(--clr-text-80) gap-12 p-5">
      <div className="md:col-start-1 md:col-end-2 max-w-full h-full">
        <aside
          className="flex flex-col sticky top-5 rounded-2xl bg-(--clr-card-60) shadow-card overflow-clip gap-6 scale-[.8] opacity-0 animate-fade-in"
          style={{
            animationTimeline: "view()",
            animationRangeStart: "entry",
            animationRangeEnd: "300px",
          }}
        >
          <img
            src="/Portfolio/images/Profile.png"
            alt=""
            className="min-h-80 max-h-115 md:min-w-100 object-cover object-bottom self-center brightness-90"
          />
          <ul className="flex flex-col gap-2 px-8 uppercase text-xl tracking-[15%]">
            {PORTFOLIO_LISTS.map((p) => (
              <li key={p.title}>
                <a href={`#${p.title}`} className="hover:text-(--clr-text-100)">
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
          <span className="flex px-8 pb-8 items-center">
            <a
              href="https://drive.google.com/file/d/1nX8mTHFBuP2PQ1MGb34lqcfemYvBQKwc/view?usp=drivesdk"
              className="hover:text-(--clr-text-100) border rounded-sm px-2 text-sm capitalize"
              target="_blank"
            >
              Resume
            </a>
            <Social />
          </span>
        </aside>
      </div>
      <main
        className={`md:col-start-2 md:col-end-3 flex flex-col text-justify max-w-full`}
      >
        {PORTFOLIO_LISTS.map((p) => (
          <article
            key={p.title}
            id={p.title}
            className="bg-(--clr-card-60) shadow-card rounded-2xl mb-8 p-8 scale-[.8] opacity-0 animate-fade-in"
            style={{
              animationTimeline: "view()",
              animationRangeStart: "entry",
              animationRangeEnd: "300px",
            }}
          >
            <h1 className="font-bold text-xl uppercase tracking-[15%]">
              {p.title}
            </h1>
            {typeof p.data === "string" && <About data={p.data} />}
            {typeof p.data === "object" && !Array.isArray(p.data) && (
              <Skill data={p.data} />
            )}
            {Array.isArray(p.data) && p.title === "Experience" && (
              <Experience data={p.data} />
            )}
            {Array.isArray(p.data) && p.title === "Project" && (
              <Project data={p.data} />
            )}
          </article>
        ))}
      </main>
    </section>
  );
}

export default Main;
