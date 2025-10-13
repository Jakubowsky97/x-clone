import Image from "next/image";

export default function DefaultAvatar() {
  return (
    <Image
      src="https://abs.twimg.com/sticky/default_profile_images/default_profile_x96.png"
      alt="Default Avatar"
      width={48}
      height={48}
      className="rounded-full"
    />
  );
}
