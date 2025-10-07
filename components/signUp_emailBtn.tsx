
type Props = {
    className?: string;
    onClick?: () => void;
};

export default function SignUpWithEmail({ className, onClick }: Props) {
    return (
        <button
            aria-label="Sign up with Email"
            onClick={onClick}
            className={`flex items-center justify-center bg-white hover:bg-gray-200 active:bg-gray-300 cursor-pointer border button-border-light rounded-4xl p-0.5 w-72 ${className ?? ''}`}
        >
            <span className="text-sm text-gray font-bold tracking-wider p-2">Utwórz konto</span>
        </button>
    )
}