import { RegisterProps } from "@/lib/types";
import { signIn } from "next-auth/react";

export async function doGoogleSignIn() {
  try {
    const res = await signIn("google", {
      redirect: false,
    });
    return res;
  } catch (error) {
    console.error("Error during Google sign-in:", error);
    throw error;
  }
}

export const doGoogleSignUp = doGoogleSignIn;

export async function doCredentialsSignIn(formData: FormData) {
  try {
    const emailOrPhone = formData.get("emailOrPhone") as string;
    const password = formData.get("password") as string;

    const isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      emailOrPhone
    );
    const isPhone = /^(\+48)?[0-9]{9}$/.test(emailOrPhone.replace(/\s/g, ""));

    const res = await signIn("credentials", {
      [isEmail ? "email" : "phone"]: emailOrPhone,
      password,
      redirect: false,
    });
    return res;
  } catch (error) {
    console.error("Error during sign-in:", error);
    throw error;
  }
}

export async function doRegister(formData: RegisterProps) {
  try {
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({
        ...formData,
      }),
    });
    return res.ok ? await res.json() : { error: "Registration failed" };
  } catch (error) {
    console.error("Error during registration:", error);
    throw error;
  }
}
