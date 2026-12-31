"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthShell from "@/components/AuthShell";
import Button from "@/components/Button";
import Input from "@/components/Input";
import { LockIcon, PhoneIcon, KeyIcon } from "@/components/Icons";
import { loginSchema, type LoginFormData } from "@/lib/schemas";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <AuthShell>
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-[#bfe8d7] text-[#263a34]">
          <LockIcon />
        </div>
        <h1 className="text-3xl font-bold text-[#263a34]">Welcome back</h1>
        <p className="mt-2 text-[#6f817b]">Log in to continue</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Mobile number"
          type="tel"
          placeholder="+977 or 97/98..."
          icon={<PhoneIcon />}
          {...register("mobile")}
          error={errors.mobile?.message}
        />
        <Input
          label="Password"
          placeholder="Enter your password"
          icon={<KeyIcon />}
          passwordToggle="icon"
          {...register("password")}
          error={errors.password?.message}
        />

        <p className="text-right text-sm text-[#6f817b]">Forgot password?</p>
        <Button type="submit">Log in</Button>
      </form>

      <p className="mt-7 text-center text-sm text-[#6f817b]">
        New here?{" "}
        <Link href="/register" className="font-bold text-[#263a34] underline underline-offset-4">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
