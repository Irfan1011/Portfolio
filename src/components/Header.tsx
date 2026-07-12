function Header() {
  return (
    <header
      className="h-lvh flex flex-col justify-center items-center bg-(--clr-hero-80) animate-parallax"
      style={{
        animationTimeline: "view()",
        animationRange: "exit",
      }}
    >
      <h1
        className="uppercase font-bold tracking-(--ls-100) m-2 md:text-5xl text-(--clr-text-60) animate-fade-out"
        style={{ animationTimeline: "view()", animationRange: "cover" }}
      >
        Portfolio
      </h1>
      <span
        className="tracking-(--ls-20) text-(--clr-text-60) animate-fade-out"
        style={{ animationTimeline: "view()", animationRange: "cover" }}
      >
        Irfan1011.github.io
      </span>
    </header>
  );
}

export default Header;
