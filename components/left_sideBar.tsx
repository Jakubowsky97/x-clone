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
import Image from "next/image";

export default function LeftSideBar() {
    const session = useSession();

    return (
        <div className="pl-25 border-r border-[#2f3336] h-full py-2">
            <SVGLogo className="w-12 h-12 my-3" />
            <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                        <FaHome className="text-4xl" />{" "}
                        <h2 className="main-text font-bold text-xl">Główna</h2>
                    </div>
                    <div className="flex items-center gap-5">
                        <IoSearchOutline className="text-3xl" />{" "}
                        <h2 className="main-text text-xl">Przeglądaj</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <IoNotificationsOutline className="text-3xl" />{" "}
                        <h2 className="main-text text-xl">Powiadomienia</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <IoMailOutline className="text-3xl" />{" "}
                        <h2 className="main-text text-xl">Wiadomości</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <Grok className="text-3xl"/> 
                        <h2 className="main-text text-xl">Grok</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <IoBookmarkOutline className="text-3xl" />{" "}
                        <h2 className="main-text text-xl">Zakładki</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <IoPeopleOutline className="text-3xl" />{" "}
                        <h2 className="main-text text-xl">Grupy dyskusyjne</h2>
                    </div>
                    <div className="flex items-center gap-2">
                        <SVGLogo className="h-10 w-10" />{" "}
                        <h2 className="main-text text-xl">Premium</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <IoPersonOutline className="text-3xl" />{" "}
                        <h2 className="main-text text-xl">Profil</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <IoEllipsisHorizontalCircle className="text-3xl" />{" "}
                        <h2 className="main-text text-xl">Więcej</h2>
                    </div>
                    <button className="flex items-center justify-center bg-white hover:bg-gray-200 active:bg-gray-300 cursor-pointer border button-border-light rounded-4xl p-1.5 mr-5 mt-2">
                        <span className="text-md text-black font-bold tracking-wider p-2">
                            Opublikuj wpis
                        </span>
                    </button>
                </div>
                <div className="">
                    <div className="flex flex-row gap-3">
                        {!session.data?.user?.image ? <DefaultAvatar /> : <Image
                            src={session.data.user.image}
                            alt="User image"
                            width={42}
                            height={42}
                            className="rounded-full"
                        />}
                        <div>
                            <h2 className="main-text font-bold">{session.data?.user?.name}</h2>
                            <p className="secondary-text">@{session.data?.user.username}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
