import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <section className="glass-panel w-full max-w-md rounded-lg p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid size-12 place-items-center rounded-lg bg-learnit-purple text-white">
            <ShieldCheck className="size-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black">Learnit Monitor</h1>
            <p className="text-sm text-slate-500">Secure national reporting access</p>
          </div>
        </div>
        <LoginForm />
      </section>
    </main>
  );
}
