"use client";
import React, { useState, ReactNode, useRef, useEffect } from "react";
import { IoCloseOutline } from "react-icons/io5";
import SVGLogo from "./logo";
import { set, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

type ModalProps = {
    isOpen?: boolean;
    onClose?: () => void;
    csrfToken: string;
};

interface LoginFormProps {
    email?: string;
    password: string;
}

export default function ModalSignIn({ isOpen: controlledOpen, onClose, csrfToken }: ModalProps) {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const isControlled = controlledOpen !== undefined;
    const show = isControlled ? controlledOpen : open;
    const panelRef = useRef<HTMLDivElement | null>(null);
    const previouslyFocused = useRef<HTMLElement | null>(null);
    const { register, handleSubmit, formState, formState: { errors } } = useForm<LoginFormProps>();
    const [emailExists, setEmailExists] = useState<boolean | null>(false);
    const [emailValue, setEmailValue] = useState<string>("");

    const onSubmitFirstStep = (data: LoginFormProps) => {
        setEmailValue(data.email || "");
        // Simulate checking if email exists
        setEmailExists(true);
    };

    const handleClose = () => {
        if (onClose) onClose();
        if (!isControlled) setOpen(false);
    };

    const handleSwitchToSignUp = () => {
        if (onClose) onClose();
        if (!isControlled) setOpen(false);
        router.push('/flow/signup');
    };

    useEffect(() => {
        const panel = panelRef.current;
        const main = document.querySelector("main");

        if (show) {
            // Save previously focused element
            previouslyFocused.current = document.activeElement as HTMLElement | null;

            // Lock body scroll
            const prevOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";

            // Hide main content from assistive tech
            if (main) main.setAttribute("aria-hidden", "true");

            // Focus the panel for keyboard users
            setTimeout(() => {
                if (panel) panel.focus();
            }, 0);

            // Keydown handler for Escape and Tab trapping
            const onKeyDown = (e: KeyboardEvent) => {
                if (e.key === "Escape") {
                    e.preventDefault();
                    handleClose();
                    return;
                }

                if (e.key === "Tab") {
                    const focusable = panel?.querySelectorAll<HTMLElement>(
                        'a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex]:not([tabindex="-1"])'
                    );
                    if (!focusable || focusable.length === 0) {
                        e.preventDefault();
                        return;
                    }
                    const first = focusable[0];
                    const last = focusable[focusable.length - 1];

                    if (e.shiftKey) {
                        if (document.activeElement === first) {
                            e.preventDefault();
                            last.focus();
                        }
                    } else {
                        if (document.activeElement === last) {
                            e.preventDefault();
                            first.focus();
                        }
                    }
                }
            };

            document.addEventListener("keydown", onKeyDown);

            return () => {
                // cleanup when modal closes
                document.removeEventListener("keydown", onKeyDown);
                document.body.style.overflow = prevOverflow;
                if (main) main.removeAttribute("aria-hidden");
                if (previouslyFocused.current) previouslyFocused.current.focus();
            };
        }
        // if not showing, do nothing
        return;
    }, [show]);

    return (
        <>
            {show && (
                <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
                    {/* Overlay with opacity */}
                    <div className="fixed inset-0 bg-gray-600 opacity-50" onClick={handleClose} />

                    {/* Modal panel */}
                    <div ref={panelRef} tabIndex={-1} className="bg-black rounded-lg px-4 py-2 max-w-max mx-auto z-10 shadow-lg">
                        <div className="flex items-center">
                            <IoCloseOutline className="text-white text-3xl cursor-pointer" onClick={handleClose} />
                            <SVGLogo className="text-white h-12 pr-12" />
                        </div>
                        {emailExists ? (
                            <form method="post" className="flex flex-col justify-center items-center my-6 px-24 gap-6" action="/api/auth/signin/email">
                                <h1 className="text-white text-3xl font-bold">Zaloguj się do serwisu Y</h1>
                                <div className="flex flex-col w-full gap-2">
                                    <input name="csrfToken" type="hidden" defaultValue={csrfToken}/>
                                    <div className="relative w-full floating-group">
                                        <input
                                            {...register("email", { required: true, maxLength: 100, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })}
                                            id="email"
                                            type="text"
                                            disabled
                                            value={emailValue}
                                            className=" peer mt-4 rounded w-full py-5 px-4 text-md leading-tight text-[#6a7282] border-0 outline-0 bg-[#111214]"
                                        />
                                        <label
                                            htmlFor="email"
                                            className="floating-label absolute left-3 top-7 z-10 text-xs text-[#6a7282] bg-[#111214] px-1 transition-all duration-150 ease-in-out"
                                        >
                                            E-mail
                                        </label>
                                    </div>
                                    <div className="relative w-full floating-group">
                                        <input
                                            {...register("password", { required: true, minLength: 8, maxLength: 100 })}
                                            id="password"
                                            type="password"
                                            className=" peer mt-4 rounded w-full py-5 px-4 text-lg leading-tight text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black placeholder-gray-500"
                                        />
                                        <label
                                            htmlFor="password"
                                            className="floating-label absolute left-3 top-7 z-10 text-xs text-[#6a7282] bg-[#111214] px-1 transition-all duration-150 ease-in-out"
                                        >
                                            Hasło
                                        </label>
                                    </div>
                                </div>
                                {errors.password && <span className="text-red-500 text-sm self-start">Proszę wprowadzić poprawne hasło (min. 8 znaków).</span>}
                                <p className="self-start text-sm text-blue -mt-2">
                                    Nie pamiętasz hasła?
                                </p>
                                <button
                                    type="submit"
                                    disabled={!formState.isValid}
                                    aria-label="Sign in with Email"
                                    className={`flex items-center justify-center ${formState.isValid ? "bg-white" : "bg-[#777a7a]"} cursor-pointer rounded-4xl p-0.5 w-72`}
                                >
                                    <span className="text-sm text-gray-800 font-bold tracking-wider p-2">Dalej</span>
                                </button>

                                <h4 className="text-md text-gray-500 w-72 text-center pt-6">
                                    Nie masz jeszcze konta? <span className="text-blue cursor-pointer hover:underline" onClick={handleSwitchToSignUp}>Zarejestruj się</span>
                                </h4>
                            </form>
                        ) : (
                            <form className="flex flex-col justify-center items-center my-6 px-24 gap-6">
                                <h1 className="text-white text-3xl font-bold">Zaloguj się do serwisu Y</h1>
                                <div className="relative w-full floating-group">
                                    <input
                                        {...register("email", { required: true, maxLength: 100, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })}
                                        id="email"
                                        type="text"
                                        placeholder="Podaj swój e-mail"
                                        className=" peer mt-4 rounded w-full py-4.5 px-4 text-lg leading-tight text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black placeholder-gray-500"
                                    />
                                    <label
                                        htmlFor="email"
                                        className="floating-label absolute left-3 top-7 z-10 text-xs text-[#6a7282] bg-black px-1 transition-all duration-150 ease-in-out"
                                    >
                                        Podaj swój e-mail
                                    </label>
                                </div>
                                {errors.email && <span className="text-red-500 text-sm self-start">Proszę wprowadzić poprawny adres e-mail.</span>}
                                <button
                                    type="submit"
                                    onClick={handleSubmit(onSubmitFirstStep)}
                                    disabled={!formState.isValid}
                                    aria-label="Sign in with Email"
                                    className={`flex items-center justify-center ${formState.isValid ? "bg-white" : "bg-[#777a7a]"} cursor-pointer rounded-4xl p-0.5 w-full`}
                                >
                                    <span className="text-sm text-gray-800 font-bold tracking-wider p-2">Dalej</span>
                                </button>
                                <button
                                    aria-label="Forgot Password"
                                    className={`flex items-center justify-center bg-black hover:bg-gray-900 active:bg-gray-800 border border-gray-600 rounded-4xl p-0.5 w-full`}
                                >
                                    <span className="text-sm text-white font-bold tracking-wider p-2">Nie pamiętasz hasła?</span>
                                </button>

                                <h4 className="text-md text-gray-500 w-full text-center pt-6">
                                    Nie masz jeszcze konta? <span className="text-blue cursor-pointer hover:underline" onClick={handleSwitchToSignUp}>Zarejestruj się</span>
                                </h4>
                            </form>
                        )}

                    </div>
                </div>
            )}
        </>
    );
}