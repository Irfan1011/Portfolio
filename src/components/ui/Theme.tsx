import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";

type ThemeProps = {
  theme: "light" | "dark";
  onSelectTheme: React.Dispatch<React.SetStateAction<"light" | "dark">>;
};

function Theme({ theme, onSelectTheme }: ThemeProps) {
  const classes =
    "bg-(--clr-toggle-80) min-w-20 min-h-8 rounded-full cursor-pointer md:min-w-40 md:min-h-12";
  const beforePseudoClasses = `before:font-(--ft-league) before:font-bold before:text-(--clr-text-60) before:text-xs before:tracking-(--ls-20) before:uppercase before:w-fit before:absolute before:translate-y-[-50%] before:top-[50%] before:transition-[1s] md:before:text-lg md:before:tracking-(--ls-60) ${theme === "dark" ? "before:content-['Dark'] before:left-1 md:before:left-4" : "before:content-['Light'] before:right-1"}`;
  const iconClasses = `w-fit h-6 p-1 bg-(--clr-bg-40) text-(--clr-text-60) rounded-full absolute top-[50%] translate-y-[-50%] md:h-10 md:p-2 ${theme === "dark" ? "right-1" : "left-1"}`;

  const handleTheme = () => {
    //If Browser doesn't support view transition WEB API
    if (!document.startViewTransition) {
      onSelectTheme((theme) => (theme === "dark" ? "light" : "dark"));
      return;
    }

    document.startViewTransition(() => {
      onSelectTheme((theme) => (theme === "dark" ? "light" : "dark"));
    });
  };

  return (
    <form className="flex">
      <input type="checkbox" id="theme" className="hidden" />
      <label
        htmlFor="theme"
        className={`${classes} ${beforePseudoClasses}`}
        onClick={handleTheme}
      >
        {theme === "dark" ? (
          <IoMoonOutline className={iconClasses} />
        ) : (
          <IoSunnyOutline className={iconClasses} />
        )}
      </label>
    </form>
  );
}

export default Theme;
