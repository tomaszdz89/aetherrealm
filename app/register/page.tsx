"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type FieldError = {
  field: string;
  message: string;
};

type BetterAuthFieldError = {
  errors: FieldError[];
  status: number;
  statusText: string;
};

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [errors, setErrors] = useState<FieldError[]>([]);
  const router = useRouter();

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const response = await signUp.email({
      name,
      email,
      password,
    });

    if (response.error) {
      const fieldErrors = (response.error as BetterAuthFieldError).errors;

      if (fieldErrors && Array.isArray(fieldErrors)) {
        setErrors(fieldErrors);
      } else {
        setErrors([]);
        setError(response.error.message || "Something went wrong. Try later.");
      }
    } else {
      router.push("/raid");
      router.refresh();
    }
  }

  const getErrorMsg = (field: string) =>
    errors.find((err) => err.field === field)?.message;

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-20">
      <div className="w-full max-w-md">
        <div className="glass shadow-3xl rounded-3xl p-10 md:p-12">
          <div className="mb-10 text-center">
            <h1 className="font-cabinet mb-4 text-4xl leading-none font-black tracking-tighter uppercase">
              create your <br />
              <span className="gradient-text">account</span>
            </h1>
            <p className="text-sm font-medium text-slate-400">
              Behind your journey as a Weaver within the void.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-2">
              <label
                className="px-1 text-[10px] font-black tracking-[0.2em] text-slate-500 uppercase"
                htmlFor="name"
              >
                Weaver name
              </label>
              <input
                autoComplete="off"
                name="name"
                required
                placeholder="Enter your name"
                onChange={(e) => setName(e.target.value)}
                className={`w-full rounded-2xl px-6 py-4 text-sm text-white placeholder:text-slate-600 ${getErrorMsg("username") ? "input-error" : "input-glass"}`}
              />
              <p className="min-h-3.75 text-[10px] font-bold tracking-wider text-red-400 uppercase">
                {getErrorMsg("username") && (
                  <span>{getErrorMsg("username")}</span>
                )}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label
                className="px-1 text-[10px] font-black tracking-[0.2em] text-slate-500 uppercase"
                htmlFor="email"
              >
                Ethereal email
              </label>
              <input
                autoComplete="off"
                name="email"
                type="email"
                placeholder="mail@mail.com"
                required
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full rounded-2xl px-6 py-4 text-sm text-white placeholder:text-slate-600 ${getErrorMsg("email") ? "input-error" : "input-glass"}`}
              />
              <p className="min-h-3.75 text-[10px] font-bold tracking-wider text-red-400 uppercase">
                {getErrorMsg("email") && <span>{getErrorMsg("email")}</span>}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label
                className="px-1 text-[10px] font-black tracking-[0.2em] text-slate-500 uppercase"
                htmlFor="password"
              >
                Neural password
              </label>
              <input
                autoComplete="off"
                name="password"
                type="password"
                placeholder="••••••••••••"
                required
                minLength={8}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full rounded-2xl px-6 py-4 text-sm text-white placeholder:text-slate-600 ${getErrorMsg("password") ? "input-error" : "input-glass"}`}
              />
              <p className="min-h-3.75 text-[10px] font-bold tracking-wider text-red-400 uppercase">
                {getErrorMsg("password") && (
                  <span>{getErrorMsg("password")}</span>
                )}
              </p>
            </div>
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center rounded-2xl bg-linear-to-br from-blue-600 to-blue-500 px-10 py-5 font-black text-slate-100 shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
            >
              Begin Adventure <ArrowRight size={18} />
            </button>

            {error && (
              <p className="min-h-3.75 text-center text-[10px] font-bold tracking-wider text-red-400 uppercase">
                {error}
              </p>
            )}
          </form>
          <div className="mt-10 space-y-4 text-center">
            <p className="text-sm text-slate-400">
              Already have an account?
              <Link
                className="font-bold text-blue-400 hover:underline"
                href="/login"
              >
                {" "}
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
