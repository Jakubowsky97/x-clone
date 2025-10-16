"use client";
import CharacterCounter from "@/components/character_counter";
import DefaultAvatar from "@/components/default_avatar";
import FollowingTab from "@/components/following_tab";
import ForYouTab from "@/components/forYou_tab";
import LeftSideBar from "@/components/left_sideBar";
import RightSideBar from "@/components/right_sideBar";
import { Grok } from "@lobehub/icons";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useState, useRef } from "react";
import { FaRegSmile } from "react-icons/fa";
import { HiOutlineGif } from "react-icons/hi2";
import { IoImageOutline, IoList, IoLocationOutline } from "react-icons/io5";
import { LuCalendarClock } from "react-icons/lu";

export default function HomePage() {
  const session = useSession();
  const [activeTab, setActiveTab] = useState<"Dla ciebie" | "Obserwujesz">(
    "Dla ciebie"
  );
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
    setText(e.target.value);
  };
  const handleProfilePictureClick = {};
  return (
    <div className="grid grid-cols-4 bg-black">
      <LeftSideBar />
      <div className="col-span-2">
        <div className="flex flex-row">
          <div
            className="py-3 w-5/12 hover:bg-[#e7e9ea1a] hover:cursor-pointer"
            onClick={() => setActiveTab("Dla ciebie")}
          >
            <h3
              className={`${
                activeTab == "Dla ciebie" ? "main-text" : "secondary-text"
              } text-md font-bold text-center`}
            >
              Dla ciebie
            </h3>
          </div>
          <div
            className="py-3 w-5/12 hover:bg-[#e7e9ea1a] hover:cursor-pointer"
            onClick={() => setActiveTab("Obserwujesz")}
          >
            <h3
              className={`${
                activeTab == "Obserwujesz" ? "main-text" : "secondary-text"
              }  text-md font-bold text-center`}
            >
              Obserwujesz
            </h3>
          </div>
        </div>
        <div className="border-b border-[#2f3336] w-10/12" />
        <div className="p-4 flex flex-row gap-4 w-10/12 border-b border-[#2f3336]">
          {!session.data?.user?.image ? (
            <DefaultAvatar onClick={() => handleProfilePictureClick} />
          ) : (
            <Image
              src={session.data.user.image}
              alt="User image"
              width={42}
              height={42}
              className="rounded-full"
              onClick={() => handleProfilePictureClick}
            />
          )}
          <div className="flex flex-col w-full">
            <div className="mb-5 mt-2">
              <textarea
                ref={textareaRef}
                onChange={handleTextareaChange}
                className="text-xl w-full bg-black resize-none outline-none"
                name="createPost"
                id="createPost"
                placeholder="Co się dzieje?"
                rows={1}
                maxLength={280}
              ></textarea>
            </div>
            <div className="flex flex-row items-center justify-between">
              <div className="flex flex-row gap-4">
                <IoImageOutline
                  className="text-blue hover:cursor-pointer"
                  size={"1.3rem"}
                />
                <HiOutlineGif
                  className="text-blue hover:cursor-pointer"
                  size={"1.3rem"}
                />
                <Grok
                  className="text-blue hover:cursor-pointer"
                  size={"1.3rem"}
                />
                <IoList
                  className="text-blue hover:cursor-pointer"
                  size={"1.3rem"}
                />
                <FaRegSmile
                  className="text-blue hover:cursor-pointer"
                  size={"1.3rem"}
                />
                <LuCalendarClock
                  className="text-blue hover:cursor-pointer"
                  size={"1.3rem"}
                />
                <IoLocationOutline
                  className="text-blue hover:cursor-pointer"
                  size={"1.3rem"}
                />
              </div>
              <div className="flex flex-row gap-4">
                <CharacterCounter text={text} maxLength={280}/>
                <button className={`flex items-center justify-center bg-white hover:bg-gray-200 active:bg-gray-300 ${text.length == 0 && "!bg-[#eff3f4]"} cursor-pointer border button-border-light rounded-4xl px-2`}>
                <span className="text-sm text-black font-bold tracking-wider p-1.5">
                  Opublikuj wpis
                </span>
              </button>
              </div>
            </div>
          </div>
        </div>
        {activeTab == "Dla ciebie" ? <ForYouTab /> : <FollowingTab />}
      </div>
      <RightSideBar />
    </div>
  );
}
