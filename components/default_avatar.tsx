import Image from "next/image";

interface Props {
  onClick?: () => void;
}

export default function DefaultAvatar({ onClick }: Props) {
  return (
    <Image
      src="https://abs.twimg.com/sticky/default_profile_images/default_profile_x96.png"
      alt="Default Avatar"
      width={42}
      height={42}
      className="rounded-full h-[42]"
      onClick={onClick}
    />
  );
}
