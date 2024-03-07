"use client";

import React, { useCallback, useRef } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "./_providers/Auth";
import { log } from "console";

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
      email: "demo@payloadcms.com",
      password: "demo",
    },
  });

  const onSubmit = useCallback(
    async (data: FormData) => {
      try {
        const responsetest = await login(data);
        await login(data);
        console.log(responsetest);
        if (redirect?.current) router.push(redirect.current as string);
        // else router.push("/posts");
      } catch (_) {
        setError(
          "There was an error with the credentials provided. Please try again.",
        );
      }
    },
    [login, router],
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {error && <div className="error">{error}</div>}
      <div>
        <label htmlFor="email">Email Address</label>
        <input id="email" type="email" required {...register("email")} />
        {errors.email && <div className="error">{errors.email.message}</div>}
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          required
          {...register("password")}
        />
        {errors.password && (
          <div className="error">{errors.password.message}</div>
        )}
      </div>
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Processing" : "Login"}
      </button>
    </form>
  );
}
