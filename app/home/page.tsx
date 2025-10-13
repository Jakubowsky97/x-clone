"use client";
import LeftSideBar from "@/components/left_sideBar";
import RightSideBar from "@/components/right_sideBar";
import { signOut, useSession } from "next-auth/react";

export default function HomePage() {
    const { data: session } = useSession();
    return (
        <div className="grid grid-cols-4 gap-3 bg-black">
            <LeftSideBar/>
            <div>
                <h1>Homepage</h1>
                <p>Hey, {session?.user?.name}</p>
                <button onClick={() => signOut()}>sign out</button>
            </div>
            <RightSideBar/>
        </div>
    )
}