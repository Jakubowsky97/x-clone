"use client";
import React, { useState, ReactNode, useRef, useEffect } from "react";
import { IoCloseOutline } from "react-icons/io5";
import SVGLogo from "./logo";
import { SubmitHandler, useForm } from "react-hook-form";
import { RegisterProps } from "@/lib/types";
import { doRegister } from "@/app/actions";

type ModalProps = {
    isOpen?: boolean;
    onClose?: () => void;
    title?: string;
    children?: ReactNode;
};

export default function ModalSignUp({
    isOpen: controlledOpen,
    onClose,
    title,
    children,
}: ModalProps) {
    const [open, setOpen] = useState(false);
    const isControlled = controlledOpen !== undefined;
    const show = isControlled ? controlledOpen : open;
    const panelRef = useRef<HTMLDivElement | null>(null);
    const previouslyFocused = useRef<HTMLElement | null>(null);
    const [isPhoneUsed, setIsPhoneUsed] = useState(true);
    const [nextStep, setNextStep] = useState<"email" | "password" | null>(
        "email"
    );
    const [userData, setUserData] = useState<{
        name: string;
        phoneNumber?: string;
        email?: string;
        month: string;
        day: string;
        year: string;
        password: string;
    } | null>(null);

    const { register, handleSubmit, formState } = useForm<RegisterProps>({
        mode: "onChange",
        defaultValues: {
            name: "",
            phoneNumber: "",
            email: "",
            month: "",
            day: "",
            year: "",
            password: "",
        },
    });
    const { errors } = formState;
    const onSubmit: SubmitHandler<RegisterProps> = async (data) => {
        console.log("submit", data);
        if (nextStep === "email") {
            setUserData(data);
            setNextStep("password");
        } else {
            const res = await doRegister({...data});

            if (res?.error) {
                console.error("Registration error:", res.error);
                return;
            } else {
                console.log("Registration successful:", res);   
            }



            if (onClose) onClose();
            if (!isControlled) setOpen(false);
        }
    };

    const handleClose = () => {
        if (onClose) onClose();
        if (!isControlled) setOpen(false);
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
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center"
                    role="dialog"
                    aria-modal="true"
                >
                    {/* Overlay with opacity */}
                    <div
                        className="fixed inset-0 bg-gray-600 opacity-50"
                        onClick={handleClose}
                    />

                    {/* Modal panel */}
                    <div
                        ref={panelRef}
                        tabIndex={-1}
                        className="bg-black rounded-lg px-4 py-2 max-w-max mx-auto z-10 shadow-lg"
                    >
                        <div className="flex items-center">
                            <IoCloseOutline
                                className="text-white text-3xl cursor-pointer"
                                onClick={handleClose}
                            />
                            <SVGLogo className="text-white h-12 pr-12" />
                        </div>
                        <form
                            className="flex flex-col justify-center items-start my-6 px-16 gap-4"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <h1 className="text-white text-3xl font-bold">
                                {nextStep === "password"
                                    ? "Potrzebne będzie hasło"
                                    : "Utwórz konto"}
                            </h1>
                            {nextStep === "password" ? (
                                <div className="flex flex-col w-md gap-52">
                                    <div className="flex flex-col w-full gap-2">
                                        <h3 className="text-gray-500 text-md ">
                                            Hasło musi zawierać co najmniej 8 znaków
                                        </h3>
                                        <div className="flex flex-col items-center w-full gap-2">
                                            {/* Floating label input for first name using peer */}
                                            <div className="relative w-full floating-group">
                                                <input
                                                    {...register("password", {
                                                        required: true,
                                                        minLength: 8,
                                                    })}
                                                    id="password"
                                                    name="password"
                                                    type="password"
                                                    placeholder="Hasło"
                                                    className="peer mt-4 rounded w-full py-4.5 px-4 text-lg leading-tight text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black placeholder-gray-500"
                                                />
                                                <label
                                                    htmlFor="password"
                                                    className="floating-label absolute left-3 top-7 z-10 text-xs text-[#6a7282] bg-black px-1 transition-all duration-150 ease-in-out"
                                                >
                                                    Hasło
                                                </label>
                                            </div>
                                            {errors.password && (
                                                <span className="text-sm text-red-500 self-start">
                                                    Minimalna liczba znaków to 8. Wpisz dłuższe hasło.
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-sm text-gray-500 break-words whitespace-normal leading-4">
                                        Rejestrując się, potwierdzasz, że akceptujesz nasze <span className="text-[#1d9bf0]">Zasady </span>
                                        i <span className="text-[#1d9bf0]">Politykę prywatności</span> oraz dokument <span className="text-[#1d9bf0]">Korzystanie z plików cookie</span>.
                                        Możemy używać Twoich informacji kontaktowych, takich jak adres
                                        e-mail i numer telefonu, do celów opisanych w naszej Polityce
                                        prywatności.
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex flex-col items-center w-full gap-4">
                                        {/* Floating label input for first name using peer */}
                                        <div className="relative w-full floating-group">
                                            <input
                                                {...register("name", {
                                                    required: true,
                                                    maxLength: 50,
                                                })}
                                                id="name"
                                                name="name"
                                                type="text"
                                                placeholder="Imię i Nazwisko"
                                                className="peer mt-4 rounded w-full py-4.5 px-4 text-lg leading-tight text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black placeholder-gray-500"
                                            />
                                            <label
                                                htmlFor="firstName"
                                                className="floating-label absolute left-3 top-7 z-10 text-xs text-[#6a7282] bg-black px-1 transition-all duration-150 ease-in-out"
                                            >
                                                Imię i Nazwisko
                                            </label>
                                        </div>
                                        {errors.name && (
                                            <span className="text-sm text-red-500 self-start">
                                                Jak się nazywasz?
                                            </span>
                                        )}
                                        {isPhoneUsed ? (
                                            <div className="relative w-full floating-group">
                                                <input
                                                    {...register("phoneNumber", {
                                                        required: true,
                                                        maxLength: 9,
                                                        minLength: 9,
                                                        pattern: /^[0-9]+$/,
                                                    })}
                                                    id="phoneNumber"
                                                    name="phoneNumber"
                                                    type="text"
                                                    placeholder="Telefon"
                                                    className="peer mt-4 rounded w-full py-4.5 px-4 text-lg leading-tight text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black placeholder-gray-500"
                                                />
                                                <label
                                                    htmlFor="phoneNumber"
                                                    className="floating-label absolute left-3 top-7 z-10 text-xs text-[#6a7282] bg-black px-1 transition-all duration-150 ease-in-out"
                                                >
                                                    Telefon
                                                </label>
                                            </div>
                                        ) : (
                                            <div className="relative w-full floating-group">
                                                <input
                                                    {...register("email", {
                                                        required: true,
                                                        maxLength: 100,
                                                        pattern:
                                                            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                                                    })}
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    placeholder="E-mail"
                                                    className="peer mt-4 rounded w-full py-4.5 px-4 text-lg leading-tight text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black placeholder-gray-500"
                                                />
                                                <label
                                                    htmlFor="email"
                                                    className="floating-label absolute left-3 top-7 z-10 text-xs text-[#6a7282] bg-black px-1 transition-all duration-150 ease-in-out"
                                                >
                                                    E-mail
                                                </label>
                                            </div>
                                        )}
                                        {errors.phoneNumber && isPhoneUsed && (
                                            <span className="text-sm text-red-500 self-start">
                                                To pole jest wymagane i powinno zawierać 9 cyfr.
                                            </span>
                                        )}
                                        {errors.email && !isPhoneUsed && (
                                            <span className="text-sm text-red-500 self-start">
                                                To pole jest wymagane i powinno być prawidłowym adresem
                                                e-mail.
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex flex-col items-end w-full">
                                        <p
                                            className="text-md text-blue hover:underline text-center no-copy"
                                            onClick={() => setIsPhoneUsed(!isPhoneUsed)}
                                        >
                                            {isPhoneUsed ? "Użyj adresu e-mail" : "Użyj telefonu"}
                                        </p>
                                    </div>
                                    <div className="flex flex-col w-full gap-2">
                                        <h4>Data urodzenia</h4>
                                        <p className="text-sm text-gray-500 mb-2 w-72">
                                            Ta informacja nie będzie widoczna publicznie. Potwierdź
                                            swoją pełnoletność, aby móc korzystać z niektórych
                                            funkcji.
                                        </p>
                                        <div className="flex flex-row gap-2">
                                            <div className="relative flex items-center">
                                                <label
                                                    htmlFor="month"
                                                    className="absolute left-2 top-2 text-xs text-gray-400 bg-black px-1"
                                                >
                                                    Miesiąc
                                                </label>
                                                <select
                                                    {...register("month", { required: true })}
                                                    id="month"
                                                    name="month"
                                                    defaultValue=""
                                                    className="appearance-none bg-black text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 rounded w-40 pt-5 pb-2 px-2.5 text-lg"
                                                >
                                                    <option value="" disabled></option>
                                                    <option value="january">styczeń</option>
                                                    <option value="february">luty</option>
                                                    <option value="march">marzec</option>
                                                    <option value="april">kwiecień</option>
                                                    <option value="may">maj</option>
                                                    <option value="june">czerwiec</option>
                                                    <option value="july">lipiec</option>
                                                    <option value="august">sierpień</option>
                                                    <option value="september">wrzesień</option>
                                                    <option value="october">październik</option>
                                                    <option value="november">listopad</option>
                                                    <option value="december">grudzień</option>
                                                </select>
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 fill-gray-500 pointer-events-none"
                                                    width="20"
                                                    height="20"
                                                >
                                                    <g>
                                                        <path d="M3.543 8.96l1.414-1.42L12 14.59l7.043-7.05 1.414 1.42L12 17.41 3.543 8.96z"></path>
                                                    </g>
                                                </svg>
                                            </div>
                                            <div className="relative flex items-center">
                                                {/* Small floating label in the top-left of the select */}
                                                <label
                                                    htmlFor="day"
                                                    className="absolute left-1 top-2 text-xs text-gray-400 bg-black px-1"
                                                >
                                                    Dzień
                                                </label>
                                                <select
                                                    {...register("day", { required: true })}
                                                    id="day"
                                                    name="day"
                                                    defaultValue=""
                                                    className="appearance-none p-2 rounded w-20 pt-5 pb-2 px-2.5 text-lg text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black"
                                                >
                                                    <option></option>
                                                    {Array.from({ length: 31 }, (_, i) => (
                                                        <option key={i + 1} value={i + 1}>
                                                            {i + 1}
                                                        </option>
                                                    ))}
                                                </select>
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 fill-gray-500 pointer-events-none"
                                                    width="20"
                                                    height="20"
                                                >
                                                    <g>
                                                        <path d="M3.543 8.96l1.414-1.42L12 14.59l7.043-7.05 1.414 1.42L12 17.41 3.543 8.96z"></path>
                                                    </g>
                                                </svg>
                                            </div>
                                            <div className="relative flex items-center">
                                                {/* Small floating label in the top-left of the select */}
                                                <label
                                                    htmlFor="year"
                                                    className="absolute left-1 top-2 text-xs text-gray-400 bg-black px-1"
                                                >
                                                    Rok
                                                </label>
                                                <select
                                                    {...register("year", { required: true })}
                                                    id="year"
                                                    name="year"
                                                    defaultValue=""
                                                    className="appearance-none p-2 rounded w-24 pt-5 pb-2 px-2.5 py-3 text-lg text-gray-300 border border-gray-600 focus:border-[#1d9bf0] focus:border-2 outline-0 bg-black"
                                                >
                                                    <option></option>
                                                    {Array.from({ length: 100 }, (_, i) => (
                                                        <option key={2024 - i} value={2024 - i}>
                                                            {2024 - i}
                                                        </option>
                                                    ))}
                                                </select>
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 fill-gray-500 pointer-events-none"
                                                    width="20"
                                                    height="20"
                                                >
                                                    <g>
                                                        <path d="M3.543 8.96l1.414-1.42L12 14.59l7.043-7.05 1.414 1.42L12 17.41 3.543 8.96z"></path>
                                                    </g>
                                                </svg>
                                            </div>
                                        </div>
                                        {(errors.month || errors.day || errors.year) && (
                                            <span className="text-sm text-red-500 self-start">
                                                Podaj prawidłową datę urodzenia.
                                            </span>
                                        )}
                                    </div>
                                </>
                            )}
                            <button
                                aria-label="Sign in with Email"
                                type="submit"
                                disabled={!formState.isValid}
                                className={`flex items-center justify-center ${!formState.isValid
                                        ? "bg-gray-500 cursor-not-allowed"
                                        : "bg-white cursor-pointer"
                                    } border-2 border-[#777a7a] rounded-4xl p-1 w-full ${nextStep == "password" ? "mt-0" : "mt-12"}`}
                            >
                                <span className="text-sm text-gray-800 font-bold tracking-wider p-2">
                                    {nextStep == "email" ? "Dalej" : "Zarejestruj się"}
                                </span>
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
