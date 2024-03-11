"use client";

import React, { useCallback, useRef } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import { useAuth } from "@/app/_providers/Auth";

type FormData = {
  email: string;
  password: string;
};

export const LoginForm: React.FC = () => {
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
    <form onSubmit={handleSubmit(onSubmit)}>
      <p>
        To log in, use the email <b>demo@payloadcms.com</b> with the password{" "}
        <b>demo</b>. To manage your users,{" "}
        <Link
          href={`${process.env.NEXT_PUBLIC_PAYLOAD_URL}/admin/collections/users`}
        >
          login to the admin dashboard
        </Link>
        .
      </p>
      {error && <div>{error}</div>}
      <div>
        <label>Email Address</label>
        <input {...register("email", { required: true })} type="email" />
        {errors.email && <span>This field is required</span>}
      </div>
      <div>
        <label>Password</label>
        <input {...register("password", { required: true })} type="password" />
        {errors.password && <span>This field is required</span>}
      </div>
      <button type="submit">{"Login"}</button>
      {/* <div>
        <Link href={`/create-account${allParams}`}>Create an account</Link>
        <br />
        <Link href={`/recover-password${allParams}`}>
          Recover your password
        </Link>
      </div> */}
    </form>
  );
};
