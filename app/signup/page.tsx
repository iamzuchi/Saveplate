"use client";

import { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { Spinner } from "@/utils/spinner";

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<string>("receiver");
  const [formState, setFormState] = useState<{ error?: string; message?: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (res.ok) {
        router.push("/login");
      } else {
        setFormState({ error: result.error });
      }
    } catch (error) {
      console.error(error);
      setFormState({ error: "Something went wrong." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-orange-400" style={{ backgroundImage: `url('/saplogin.png')` }}>
      <div className="relative z-10 bg-white rounded-xl shadow-lg p-8 w-full max-w-lg mx-4 space-y-6">
        <h2 className="text-3xl font-bold text-gray-800 text-center">Create Account</h2>

        <form onSubmit={handleSignup} className="space-y-4">
          <Input name="name" placeholder="Full Name" required />
          <Input name="email" type="email" placeholder="Email address" required />
          <Input name="phoneNumber" placeholder="Phone Number" required />
          <Input name="age" type="number" placeholder="Age" min={1} required />
          <Input name="password" type="password" placeholder="Password" required />
          <Input name="confirmPassword" type="password" placeholder="Confirm Password" required />

          {/* Role Selection */}
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger>
              <SelectValue placeholder="Select User Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="receiver">Receiver</SelectItem>
              <SelectItem value="donor">Donor</SelectItem>
              <SelectItem value="driver">Driver</SelectItem>
            </SelectContent>
          </Select>

          {/* Donor-specific fields */}
          {role === "donor" && (
            <>
              <Input name="restaurantName" placeholder="Restaurant Name" required />
              <Input name="restaurantAddress" placeholder="Restaurant Address" required />
              <Input name="location" placeholder="Location (City/Area)" required />
            </>
          )}

          {/* Driver-specific fields */}
          {role === "driver" && (
            <>
              <Input name="vehicleName" placeholder="Vehicle Name" required />
              <Input name="licensePlate" placeholder="License Plate Number" required />
              <Input name="driverImage" type="url" placeholder="Driver Image URL" required />
              <Input name="vehicleType" placeholder="Vehicle Type (e.g., Van, Car)" required />
            </>
          )}

          <input type="hidden" name="role" value={role} />

          {formState?.error && (
            <p className="text-red-600 text-sm text-center">{formState.error}</p>
          )}

          <button type="submit" disabled={isLoading} className="w-full bg-orange-500 text-white p-3 rounded hover:bg-orange-600">
            {isLoading ? (<><Spinner /> Creating...</>) : ("Create Account")}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-orange-500 font-medium">Log in</a>
        </p>
      </div>
    </div>
  );
}
