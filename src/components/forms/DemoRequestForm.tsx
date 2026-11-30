"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { siteConfig } from "@/config/site";
import {
  demoFormSchema,
  employeeSizeOptions,
  type DemoFormValues,
} from "@/lib/validations";
import type { FormStatus } from "@/types";

export function DemoRequestForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      company: "",
      employees: "",
      phone: "",
      preferredDate: "",
      requirements: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("submitting");
    setServerError("");

    try {
      if (siteConfig.demoApiUrl) {
        const response = await fetch(siteConfig.demoApiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        if (!response.ok) {
          throw new Error("Unable to submit your demo request right now.");
        }
      } else {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
      setStatus("success");
      reset();
    } catch (error) {
      setStatus("error");
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Full name"
          autoComplete="name"
          {...register("fullName")}
          error={errors.fullName?.message}
        />
        <Input
          label="Business email"
          type="email"
          autoComplete="email"
          {...register("email")}
          error={errors.email?.message}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Company name"
          autoComplete="organization"
          {...register("company")}
          error={errors.company?.message}
        />
        <Select
          label="Number of employees"
          options={employeeSizeOptions.map((value) => ({
            value,
            label: value,
          }))}
          {...register("employees")}
          error={errors.employees?.message}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Phone number"
          type="tel"
          autoComplete="tel"
          {...register("phone")}
          error={errors.phone?.message}
        />
        <Input
          label="Preferred demo date"
          type="date"
          {...register("preferredDate")}
          error={errors.preferredDate?.message}
        />
      </div>
      <Textarea
        label="Additional requirements"
        {...register("requirements")}
        error={errors.requirements?.message}
      />

      {status === "success" ? (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800" role="status">
          Demo request received. We will follow up when demo routing is connected.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {serverError}
        </p>
      ) : null}

      <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? "Submitting..." : "Request demo"}
      </Button>
    </form>
  );
}
