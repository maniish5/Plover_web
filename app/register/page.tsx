"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthShell from "@/components/AuthShell";
import Button from "@/components/Button";
import Input from "@/components/Input";
import { PhoneIcon, UserIcon, KeyIcon } from "@/components/Icons";
import { registerSchema, type RegisterFormData } from "@/lib/schemas";

export default function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <AuthShell>
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-[#263a34]">Create account</h1>
        <p className="mt-2 text-[#6f817b]">Join Plover and find care services</p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Full name"
          placeholder="Enter your full name"
          icon={<UserIcon />}
          {...register("fullName")}
          error={errors.fullName?.message}
        />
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
          placeholder="Create a password"
          icon={<KeyIcon />}
          passwordToggle="text"
          {...register("password")}
          error={errors.password?.message}
        />

        <Button type="submit">Create account</Button>
      </form>

      <p className="mt-7 text-center text-sm text-[#6f817b]">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-[#263a34] underline underline-offset-4">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
