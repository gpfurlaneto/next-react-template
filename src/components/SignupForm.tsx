"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

type SignupFormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: "developer" | "designer" | "manager" | "";
  terms: boolean;
};

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-200";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-xs text-red-600">
      {message}
    </p>
  );
}

export function SignupForm() {
  const [submitted, setSubmitted] = useState<SignupFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
      terms: false,
    },
  });

  const onSubmit: SubmitHandler<SignupFormValues> = async (data) => {
    // Simula uma chamada de API
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(data);
    reset();
  };

  return (
    <div className="w-full max-w-md">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-zinc-700">
            Nome
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={inputClass}
            aria-invalid={!!errors.name}
            {...register("name", {
              required: "Informe seu nome",
              minLength: { value: 2, message: "Mínimo de 2 caracteres" },
            })}
          />
          <FieldError message={errors.name?.message} />
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-zinc-700">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            aria-invalid={!!errors.email}
            {...register("email", {
              required: "Informe seu e-mail",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "E-mail inválido",
              },
            })}
          />
          <FieldError message={errors.email?.message} />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-zinc-700">
            Senha
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            className={inputClass}
            aria-invalid={!!errors.password}
            {...register("password", {
              required: "Informe uma senha",
              minLength: { value: 8, message: "Mínimo de 8 caracteres" },
            })}
          />
          <FieldError message={errors.password?.message} />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-1 block text-sm font-medium text-zinc-700"
          >
            Confirmar senha
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            className={inputClass}
            aria-invalid={!!errors.confirmPassword}
            {...register("confirmPassword", {
              required: "Confirme a senha",
              validate: (value) =>
                value === getValues("password") || "As senhas não conferem",
            })}
          />
          <FieldError message={errors.confirmPassword?.message} />
        </div>

        <div>
          <label htmlFor="role" className="mb-1 block text-sm font-medium text-zinc-700">
            Função
          </label>
          <select
            id="role"
            className={inputClass}
            aria-invalid={!!errors.role}
            {...register("role", { required: "Selecione uma função" })}
          >
            <option value="">Selecione...</option>
            <option value="developer">Desenvolvedor(a)</option>
            <option value="designer">Designer</option>
            <option value="manager">Gestor(a)</option>
          </select>
          <FieldError message={errors.role?.message} />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm text-zinc-700">
            <input
              type="checkbox"
              className="size-4 rounded border-zinc-300 accent-indigo-600"
              {...register("terms", { required: "Você precisa aceitar os termos" })}
            />
            Aceito os termos de uso
          </label>
          <FieldError message={errors.terms?.message} />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Enviando..." : "Criar conta"}
        </button>
      </form>

      {submitted && (
        <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm font-medium text-emerald-800">Dados enviados:</p>
          <pre className="mt-2 overflow-x-auto text-xs text-emerald-900">
            {JSON.stringify({ ...submitted, password: "***", confirmPassword: "***" }, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
