"use client";

import { EmailFieldIcon, PasswordFieldIcon } from "@/components/reusable/AuthFieldIcons";
import Logo from "@/components/reusable/Logo";
import { PrimaryButton } from "@/components/reusable/PrimaryButton";
import { TextField } from "@/components/reusable/TextField";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

interface AdminLoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

export function AdminLoginView() {
  const router = useRouter();
  const { control, handleSubmit } = useForm<AdminLoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
  });

  function onSubmit() {
    router.push("/admin");
  }

  return (
    <div className="min-h-screen bg-[#F1F2F4] px-4 py-8 sm:py-10">
      <div className="mx-auto flex w-full max-w-[1000px] flex-col items-center">
        <Logo
          label="Place Holder Logo"
          iconWrapClassName="size-11 sm:size-12"
          iconClassName="size-6 sm:size-7"
          textClassName="text-xl font-medium"
        />

        <section className="mt-16 w-full max-w-[430px] rounded-3xl bg-[#F8F8F9] p-5 sm:p-6">
          <header className="text-center">
            <h1 className="text-2xl font-semibold text-[#171D29]">Vitalyze Portal</h1>
            <h2 className="mt-4 text-lg font-medium text-[#171D29]">Login to Admin Portal</h2>
            <p className="mt-2 text-sm text-[#5E6574]">
              Enter your credentials required below.
            </p>
          </header>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-3">
            <TextField
              control={control}
              name="email"
              label="Email:"
              placeholder="Type your email id"
              type="email"
              icon={<EmailFieldIcon />}
              rules={{ required: "Email is required" }}
            />

            <TextField
              control={control}
              name="password"
              label="Password:"
              placeholder="Type your password"
              type="password"
              icon={<PasswordFieldIcon />}
              rules={{ required: "Password is required" }}
            />

            <Controller
              control={control}
              name="rememberMe"
              render={({ field }) => (
                <label className="flex cursor-pointer items-center gap-2 text-sm text-[#73777C]">
                  <input
                    type="checkbox"
                    name={field.name}
                    checked={Boolean(field.value)}
                    onBlur={field.onBlur}
                    onChange={(event) => field.onChange(event.target.checked)}
                    ref={field.ref}
                    className="size-3.5 rounded border-[var(--border)]"
                  />
                  Remember me
                </label>
              )}
            />

            <PrimaryButton
              label="Log in"
              type="submit"
              className="mt-3 h-11 w-full py-0 text-sm"
            />
          </form>
        </section>
      </div>
    </div>
  );
}
