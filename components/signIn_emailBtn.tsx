import React from "react";

type Props = {
    className?: string;
    onClick?: () => void;
};

export default function SignInWithEmail({ className, onClick }: Props) {
    return (
        <button
            aria-label="Sign in with Email"
            onClick={onClick}
            className={`flex items-center justify-center bg-black hover:bg-gray-900 active:bg-gray-800 border border-gray-600 rounded-4xl p-0.5 w-72 ${className ?? ""}`}
        >
            <span className="text-sm text-white font-bold tracking-wider p-2">Zaloguj się</span>
        </button>
    );
}