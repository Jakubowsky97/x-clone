import { FaHome } from "react-icons/fa";
import SVGLogo from "./logo";
import {
  IoBookmarkOutline,
  IoEllipsisHorizontalCircle,
  IoMailOutline,
  IoNotificationsOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoSearchOutline,
} from "react-icons/io5";
import { Grok } from "@lobehub/icons";
import { useSession } from "next-auth/react";
import DefaultAvatar from "./default_avatar";

export default function LeftSideBar() {
  const session = useSession();
  return (
    <div className="pl-25 border-r h-full">
      <SVGLogo className="w-12 h-12 mt-3" />
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <FaHome className="text-4xl" />{" "}
          <h2 className="font-bold text-xl mt-2">Główna</h2>
        </div>
        <div className="flex items-center gap-5">
          <IoSearchOutline className="text-3xl" />{" "}
          <h2 className=" text-xl mt-2">Przeglądaj</h2>
        </div>
        <div className="flex items-center gap-4">
          <IoNotificationsOutline className="text-3xl" />{" "}
          <h2 className=" text-xl mt-2">Powiadomienia</h2>
        </div>
        <div className="flex items-center gap-4">
          <IoMailOutline className="text-3xl" />{" "}
          <h2 className=" text-xl mt-2">Wiadomości</h2>
        </div>
        <div className="flex items-center gap-4">
          <Grok className="text-3xl" /> <h2 className=" text-xl mt-2">Grok</h2>
        </div>
        <div className="flex items-center gap-4">
          <IoBookmarkOutline className="text-3xl" />{" "}
          <h2 className=" text-xl mt-2">Zakładki</h2>
        </div>
        <div className="flex items-center gap-4">
          <IoPeopleOutline className="text-3xl" />{" "}
          <h2 className=" text-xl mt-2">Grupy dyskusyjne</h2>
        </div>
        <div className="flex items-center gap-2">
          <SVGLogo className="h-10 w-10" />{" "}
          <h2 className=" text-xl mt-2">Premium</h2>
        </div>
        <div className="flex items-center gap-4">
          <IoPersonOutline className="text-3xl" />{" "}
          <h2 className=" text-xl mt-2">Profil</h2>
        </div>
        <div className="flex items-center gap-4">
          <IoEllipsisHorizontalCircle className="text-3xl" />{" "}
          <h2 className=" text-xl mt-2">Więcej</h2>
        </div>
        <button className="flex items-center justify-center bg-white hover:bg-gray-200 active:bg-gray-300 cursor-pointer border button-border-light rounded-4xl p-1.5 mr-5">
          <span className="text-md text-black font-bold tracking-wider p-2">
            Opublikuj wpis
          </span>
        </button>
      </div>
      <div>
        <div>
          {!session.data?.user?.image ? <DefaultAvatar /> : <div></div>}
          <div>
            <h2>{session.data?.user?.name}</h2>
            <p>{session.data?.user.}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
