import { BiLogoGmail, BiLogoWhatsapp } from "react-icons/bi";

type SocialProps = {
  width?: string;
  height?: string;
};

function Social({ width = "[1.2rem]", height = "[1.2rem]" }: SocialProps) {
  return (
    <div className="flex gap-4 px-4">
      <a
        href="https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=irfan10112001@gmail.com"
        target="_blank"
      >
        <BiLogoGmail
          className={`cursor-pointer text-red-700 h-${height} w-${width} hover:translate-y-[-20%]`}
        />
      </a>
      <a href="https://wa.me/6287898131821" target="_blank">
        <BiLogoWhatsapp
          className={`cursor-pointer text-emerald-500 h-${height} w-${width} hover:translate-y-[-20%]`}
        />
      </a>
    </div>
  );
}

export default Social;
