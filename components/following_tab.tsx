export default function FollowingTab() {
    return (
        <div className="flex justify-center w-10/12">
            <div className="flex flex-col w-1/2 gap-2 mt-10">
                <h2 className="main-text text-4xl font-bold">Witamy na Y.</h2>
                <p className="secondary-text">Tutaj najszybciej dowiesz się, co słychać na świecie. Znajdź osoby i tematy warte obserwowania.</p>
                <button className="flex items-center justify-center blue-button hover:button-blue-hover cursor-pointer rounded-4xl p-1.5 mt-4 w-1/2">
                    <span className="text-md text-white font-bold tracking-wider p-2">
                        Zaczynajmy!
                    </span>
                </button>
            </div>
        </div>
    );
}