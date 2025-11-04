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
      <div className="w-1/2 bg-[#F7931E] flex items-center justify-center align-middle p-8">
        <Image
          src="/saplogin.svg"
          alt="Login illustration"
          width={700}
          height={700}
          className="rounded-lg"
        />
      </div>
      )}

      {/* Right Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center p-10 md:p-10 bg-gray-50 shadow-lg rounded-xl md:rounded-none text-center">
        <h2 className="text-5xl font-bold text-gray-800 mb-4 leading-tight">
          Bridge the Gap Between <br />
          <span className="text-[#F7931E]">Waste and Want.</span>
        </h2>
        <p className="text-gray-600 mb-6">
          Save A Plate connects people to rescue surplus food and feed those in need.
        </p>
       <div
       onClick={handleGoogleLogin}
        className="rounded-3xl p-3 border-black-500 border-2 flex items-center justify-center gap-2 hover:bg-orange-300 " >
       <Image src="/google.svg" alt="Google" width={20} height={20} />
       <span>Sign in with Google</span>
        </div>

       <div className="flex items-center justify-center gap-4 my-6"> 
          <div className="h-px w-full bg-gray-300"></div>
          <p className="text-gray-500 whitespace-nowrap">or</p>
          <div className="h-px w-full bg-gray-300"></div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div >
            <p className="text-left p-2">Email</p>
            <Input
              type="email"
              className="w-full rounded-3xl p-6 border-black-500 border-2 flex items-center justify-center gap-2 "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          
          <div className="relative">
          <p className="text-left p-2">Password</p>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full rounded-3xl p-6 border-black-500 border-2 flex items-center justify-center gap-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="absolute right-6 top-16 transform -translate-y-1/2"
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
            className="w-full bg-[#F7931E] text-white p-6 hover:bg-orange-600 rounded-3xl  border-black-500 border-2 flex items-center justify-center gap-2  " 
          >
            Sign In
          </Button>

          <p className="text-center text-sm text-gray-600">
            Don&apos;t have an account?{" "}
            <a href="/signup" className="text-black font-medium">
              Create free account
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
