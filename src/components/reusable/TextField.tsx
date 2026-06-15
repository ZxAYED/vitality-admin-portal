"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import {
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
  useController,
} from "react-hook-form";

interface TextFieldProps<TFormValues extends FieldValues> {
  control: Control<TFormValues>;
  name: Path<TFormValues>;
  label: string;
  placeholder?: string;
  type?: "text" | "email" | "password" | "number" | "tel";
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  icon?: ReactNode;
  rules?: RegisterOptions<TFormValues, Path<TFormValues>>;
}

export function TextField<TFormValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  disabled = false,
  className,
  inputClassName,
  icon,
  rules,
}: TextFieldProps<TFormValues>) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { field, fieldState } = useController({
    control,
    name,
    rules,
  });

  const fieldValue =
    typeof field.value === "string" || typeof field.value === "number"
      ? String(field.value)
      : "";
  const isPasswordField = type === "password";
  const inputType = isPasswordField && isPasswordVisible ? "text" : type;

  return (
    <div className={clsx("space-y-1.5", className)}>
      <Label htmlFor={name} className="text-sm text-[#3394F5]">
        {label}
      </Label>
      <div className="relative">
        {icon ? (
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2">
            {icon}
          </span>
        ) : null}
        <Input
          id={name}
          name={field.name}
          type={inputType}
          value={fieldValue}
          onChange={field.onChange}
          onBlur={field.onBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={clsx(
            "py-3 rounded-lg border-[var(--border)] bg-[#E1E3E5] px-3 text-sm shadow-none",
            icon ? "pl-10" : "",
            isPasswordField ? "pr-10" : "",
            "placeholder:text-[#B8BFCC] focus-visible:border-[#C3C7CB] focus-visible:ring-2 focus-visible:ring-[color:#C3C7CB]/20",
            fieldState.error &&
              "border-[var(--error)] focus-visible:ring-[color:var(--error)]/20",
            inputClassName,
          )}
        />
        {isPasswordField ? (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.8 }}
            type="button"
            onClick={() => setIsPasswordVisible((previous) => !previous)}
            className="absolute top-1/2 right-3 cursor-pointer -translate-y-1/2 text-[#A6ACB2]"
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
          >
            {isPasswordVisible ? (
              <EyeOff className="size-5" />
            ) : (
              <Eye className="size-5" />
            )}
          </motion.button>
        ) : null}
      </div>
      {fieldState.error?.message ? (
        <p className="text-sm text-[var(--error)]">
          {fieldState.error.message}
        </p>
      ) : null}
    </div>
  );
}
