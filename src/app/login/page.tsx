"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Loader2,
  Compass,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth-context";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [showRegisteredMessage, setShowRegisteredMessage] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  useEffect(() => {
    if (searchParams.get("registered") === "true") {
      setShowRegisteredMessage(true);
    }
  }, [searchParams]);

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, router]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const result = await login(formData.email, formData.password);

    setIsSubmitting(false);

    if (result.success) {
      router.push("/dashboard");
    } else {
      setError(result.error || "Login failed. Please try again.");
    }
  };

  return (
    <main className="min-h-screen flex">
      {/* Left Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative gradient-hero overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-center items-center w-full p-12 text-white">
          {/* Logo */}
          <div className="flex items-center gap-4 mb-12">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <span
                className="text-3xl font-bold"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                P
              </span>
            </div>
            <div>
              <p
                className="text-2xl font-bold"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                PAEC 360 Tour
              </p>
              <p className="text-white/80 text-sm">Science XPdition</p>
            </div>
          </div>

          {/* Hero Content */}
          <div className="text-center max-w-md">
            <div className="w-24 h-24 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-8">
              <Compass className="w-12 h-12" />
            </div>
            <h1
              className="text-4xl font-bold mb-4"
              style={{ fontFamily: "Oswald, sans-serif" }}
            >
              Explore Science In 360&deg;
            </h1>
            <p className="text-white/80 text-lg">
              Step into an immersive educational journey with interactive 360°
              virtual tours.
            </p>
          </div>

          {/* Floating elements */}
          <div className="absolute top-20 right-20 w-32 h-32 bg-amber-300 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-20 left-20 w-40 h-40 bg-orange-400 rounded-full blur-3xl opacity-30" />
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-[#FFFBF7]">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
              <span
                className="text-white font-bold text-xl"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                P
              </span>
            </div>
            <div>
              <p
                className="text-xl font-bold text-stone-800"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                PAEC 360 Tour
              </p>
              <p className="text-xs text-stone-500">Science XPdition</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-orange-100">
            <div className="text-center mb-8">
              <h2
                className="text-3xl font-bold text-stone-800 mb-2"
                style={{ fontFamily: "Oswald, sans-serif" }}
              >
                Welcome To Science XPdition
              </h2>
              <p className="text-stone-600">
                Log in to continue your interactive 360° learning journey.
              </p>
            </div>

            {/* Success message for new registration */}
            {showRegisteredMessage && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <p className="text-green-700 text-sm">
                  Account created successfully! Please log in.
                </p>
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {/* Demo credentials notice */}
            <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-xl">
              <p className="text-orange-800 text-sm font-medium mb-2">
                Demo Credentials:
              </p>
              <div className="text-orange-700 text-xs space-y-1">
                <p>
                  <span className="font-medium">School:</span> tour1@school.edu
                  / demo123
                </p>
                <p>
                  <span className="font-medium">Individual:</span>{" "}
                  demo@individual.com / demo123
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email"
                  className="mt-1.5"
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative mt-1.5">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your password"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="w-4 h-4 rounded border-stone-300 text-orange-500 focus:ring-orange-500"
                  />
                  <span className="text-sm text-stone-600">Remember me</span>
                </label>
                <Link
                  href="#"
                  className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full py-6 font-semibold text-lg shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-stone-600">
                Do not have an account?{" "}
                <Link
                  href="/register"
                  className="text-orange-500 hover:text-orange-600 font-semibold"
                >
                  Register Now
                </Link>
              </p>
            </div>
          </div>

          {/* Back to home */}
          <div className="text-center mt-6">
            <Link
              href="/"
              className="text-stone-500 hover:text-orange-500 text-sm"
            >
              &larr; Back to home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
