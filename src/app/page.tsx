import { SignupForm } from "@/components/SignupForm";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 bg-zinc-50 px-4 py-16">
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Exemplo de React Hook Form
        </h1>
        <p className="mt-1 text-sm text-zinc-600">
          Next.js + React + Tailwind CSS + React Hook Form
        </p>
      </div>
      <SignupForm />
    </main>
  );
}
