"use client";

import { signIn } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation"; // Import useRouter hook
import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isImageVisible, setIsImageVisible] = useState(true); // State to control image visibility
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility
  const router = useRouter(); // Initialize the router to navigate programmatically

   useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsImageVisible(false) // Hide image on small screen sizes
      } else {
        setIsImageVisible(true) // Show image on larger screens
      }
    }

    window.addEventListener("resize", handleResize)
    handleResize() // Call it initially to set the correct state

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Show loading toast
    toast.loading("Logging in...");

    try {
      // Call signIn with credentials provider
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false, // Prevent NextAuth from automatically redirecting
        callbackUrl: "/dashboard", // Specify the callback URL after successful login
      });

      // Check if login was successful
      if (res?.ok) {
        toast.success("Login successful!");

        // Wait for session to be available
        const checkSessionInterval = setInterval(async () => {
          const sessionRes = await fetch("/api/auth/session");
          const sessionData = await sessionRes.json();

          if (sessionData?.user) {
            clearInterval(checkSessionInterval);
            router.push("/dashboard"); // Redirect to dashboard after session is available
          }
        }, 500); // Poll every 500ms to check if the session is available
      } else {
        toast.error(res?.error || "Login failed. Please try again."); // Show specific error from NextAuth
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("Login Error:", error);
    }
  };

  const handleGoogleLogin = () => {
    signIn("google", { callbackUrl: "/dashboard" }); // Automatically redirects to /dashboard after Google login
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Illustration */}
      {isImageVisible && (
      <div className="w-1/2 md:block bg-orange-500 flex items-center justify-center p-8">
        <Image
          src="/saplogin.png"
          alt="Login illustration"
          width={400}
          height={400}
          className="rounded-lg"
        />
      </div>
      )}

      {/* Right Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-10 bg-gray-50 shadow-lg rounded-xl md:rounded-none text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4 leading-tight">
          Bridge the Gap Between <br />
          <span className="text-orange-500">Waste and Want.</span>
        </h2>
        <p className="text-gray-600 mb-6">
          Save A Plate connects people to rescue surplus food and feed those in need.
        </p>

        <Button
          onClick={handleGoogleLogin}
          className="w-full border rounded-lg py-2 mb-4 flex items-center justify-center gap-2 hover:bg-orange-300 cursor-pointer"
        >
          <Image src="/google.svg" alt="Google" width={20} height={20} />
          <span>Sign in with Google</span>
        </Button>

        <div className="text-center text-gray-500 mb-4">or</div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            type="email"
            placeholder="Email address"
            className="w-full border p-3 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full border p-3 rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-400" />
              ) : (
                <Eye className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>

          <div className="flex justify-between text-sm text-gray-600">
            <label className="flex items-center gap-1">
              <input type="checkbox" name="rememberMe" />
              Remember me
            </label>
            <a href="/forgot-password" className="text-orange-500 hover:underline">
              Forgot password?
            </a>
          </div>

          <Button
            type="submit"
            className="w-full bg-orange-500 text-white p-3 rounded hover:bg-orange-600"
          >
            Sign In
          </Button>

          <p className="text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <a href="/signup" className="text-orange-500 font-medium">
              Create free account
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
