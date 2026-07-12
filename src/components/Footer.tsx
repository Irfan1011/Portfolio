import Social from "@components/ui/Social";

function Footer() {
  return (
    <footer className="place-items-center bg-(--clr-hero-80) text-(--clr-text-60) py-4 px-8 leading-(--lh-3)">
      <span className="flex justify-center gap-4 pb-4">
        <Social width="6" height="6" />
      </span>
      <hr className="w-full" />
      <p className="uppercase tracking-(--ls-20)">
        @2026. Design and Build By <strong>Irfan</strong>
      </p>
    </footer>
  );
}

export default Footer;
