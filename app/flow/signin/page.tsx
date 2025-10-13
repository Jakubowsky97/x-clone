"use client";
import React from "react";
import { useRouter } from "next/navigation";
import SVGLogo from "@/components/logo";
import ModalSignIn from "@/components/modal_signIn";
import SignUpWithGoogle from "@/components/signUp_googleBtn";
import SignUpWithApple from "@/components/signUp_appleBtn";
import SignUpWithEmail from "@/components/signUp_emailBtn";
import SignInWithEmail from "@/components/signIn_emailBtn";
import { getCsrfToken, getSession } from "next-auth/react";
import { doGoogleSignIn } from "@/app/actions";

export default function FlowSignupPage({ csrfToken }: { csrfToken: string }) {
  const router = useRouter();

  const close = () => {
    // navigate back to homepage (adjust if you want a different route)
    router.push("/");
  };

    const handleGoogleSignIn = async () => {

    const result = await doGoogleSignIn();

    if (result?.ok) {
      router.push("/home");
      router.refresh();
    } else {
      console.error("Error duri")
    }
  };


  return (
    <main className="flex min-h-screen flex-row  justify-between p-24 pr-0 bg-black">
      <SVGLogo />
      <div className="p-10 pt-0 ml-40">
        <div className="flex flex-col">
          <div className="flex flex-col gap-12 mb-10">
            <h1 className="text-7xl font-bold text-white">Najświeższe wieści ze świata</h1>
            <h3 className="text-4xl font-black text-white">Dołącz już dziś.</h3>
          </div>

          <div className="flex flex-col gap-6">
            <SignUpWithGoogle onClick={() => handleGoogleSignIn()}/>
            <SignUpWithApple />
          </div>
          <div className="mt-2 flex flex-row gap-2 w-72">
            <hr className="w-full mt-3 text-gray" />
            <h2 className="text-white">LUB</h2>
            <hr className="w-full mt-3 text-gray" />
          </div>
          <SignUpWithEmail className="mt-2" />
          <p className="mt-4 text-xs text-gray-500 w-72">
            Rejestrując się, zgadzasz się na nasze Warunki świadczenia usług i Politykę prywatności.
          </p>
          <div>
            <h3 className="mt-10 text-lg text-white font-bold">Masz już konto?</h3>
            <SignInWithEmail className="mt-4" />
            <ModalSignIn isOpen={true} onClose={close} csrfToken={csrfToken} />
          </div>
        </div>
      </div>
    </main>
  );
}

FlowSignupPage.getInitialProps = async (context: any) => {
  const {req,res} = context;
  const session = await (getSession({req}));

  if(session && res && session.user) {
    res.writeHead(302, {Location: '/home'});
    res.end();
    return;
  }

  return {
    session: undefined,
    csrfToken: await getCsrfToken(),
  };
};
