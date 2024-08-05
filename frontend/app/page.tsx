"use client";

import React, { useCallback, useRef } from "react";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "./_providers/Auth";

type FormData = {
  email: string;
  password: string;
};

export default function Home() {
  const searchParams = useSearchParams();
  const allParams = searchParams.toString()
    ? `?${searchParams.toString()}`
    : "";
  const redirect = useRef(searchParams.get("redirect"));
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<FormData>({
    defaultValues: {
      email: "demo@demo.com",
      password: "demo",
    },
  });

  const onSubmit = useCallback(
    async (data: FormData) => {
      try {
        const responsetest = await login(data);
        await login(data);
        if (redirect?.current) router.push(redirect.current as string);
        else router.push("/posts");
      } catch (_) {
        setError(
          "There was an error with the credentials provided. Please try again.",
        );
      }
    },
    [login, router],
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm rounded-md bg-white p-6 shadow-md"
      >
        <div className="mb-4">
          {errors.email && (
            <p className="mb-2 text-xs italic text-red-500">
              {errors.email.message}
            </p>
          )}
          <label
            htmlFor="email"
            className="block text-sm font-bold text-gray-700"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            {...register("email")}
            className="w-full rounded-md border bg-gray-100 p-2 text-sm text-gray-700 focus:border-emerald-600 focus:outline-none focus:ring"
          />
        </div>
        <div className="mb-6">
          {errors.password && (
            <p className="mb-2 text-xs italic text-red-500">
              {errors.password.message}
            </p>
          )}
          <label
            htmlFor="password"
            className="block text-sm font-bold text-gray-700"
          >
            Contraseña
          </label>
          <input
            id="password"
            type="password"
            required
            {...register("password")}
            className="w-full rounded-md border bg-gray-100 p-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none focus:ring"
          />
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full rounded-md bg-emerald-700 p-3 text-sm font-semibold text-white hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-opacity-50 ${isLoading ? "cursor-not-allowed opacity-50" : ""}`}
          >
            {isLoading ? "Processing" : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
}
