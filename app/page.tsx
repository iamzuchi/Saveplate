"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <main className=" mt-0 pt-0">

      <Navbar />
      {/* Hero Section */}
      <section className="bg-orange-50 py-20 px-6 text-center space-y-6">
        <h1 className="text-4xl font-bold max-w-3xl mx-auto">
          Together, We Can <span className="text-orange-400">End Food <br /> Waste</span> and <span className="text-orange-400">Fight Hunger</span>
        </h1> 
        <p className="text-gray-700 max-w-xl mx-auto">
          Good food gets wasted while many people go hungry. Save A Plate connects donors, drivers, and communities to rescue and deliver surplus food safely and fast.
        </p>
        <span className="border border-r-black-500 rounded-2xl m-4 p-2 pr-1">
          <MapPin className="inline-block w-5 h-5 bg-black-500" />
          <input
            type="text"
            placeholder="Enter your location"
            className="border-none border-gray-300 rounded-md p-2"
          />
          <Button className="bg-orange-400 text-white rounded-2xl">Donate Now</Button>
        </span>
        <div className="flex justify-center mt-10">
          <Image src="/Frame.png" alt="Food" width={800} height={300} />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 text-center space-y-8">
        <div className="flex flex-wrap justify-center gap-8">
          <Image src="/about1.png" alt="Share Meal" width={180} height={180} />
          <Image src="/about2.png" alt="Fight Hunger" width={180} height={180} />
        </div>
        <h2 className="text-3xl font-bold text-orange-400">ABOUT US</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Save A Plate is a tech-powered platform that connects food donors, volunteer drivers, and communities in need. We recover surplus food and deliver it safely and quickly to reduce waste and fight hunger one plate at a time
        </p>
        <Button className="bg-orange-500 text-white">EXPLORE MORE</Button>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 text-center space-y-10">
        <h2 className="text-3xl font-bold">Watch How Save A Plate Works</h2>
        <div className="flex justify-center">
          <div className="border-4 border-orange-500 rounded-lg overflow-hidden">
            <Image src="/how-it-works.png" alt="How it works" width={800} height={400} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-orange-50 text-center space-y-8">
        <h2 className="text-3xl font-bold">A Wide Range of Save A Plate Services</h2>
        <div className="flex justify-center">
          <div className="bg-orange-500 text-white rounded-xl p-6 space-y-4">
            <h3 className="text-2xl font-semibold">Food Rescue & Distribution</h3>
            <p>
              Connecting donors with community centers and food banks to redirect surplus meals and prevent waste.
            </p>
            <Button variant="outline" className="text-orange-500 border-white">View Services</Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 text-center space-y-10">
        <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
        <div className="space-y-6 max-w-2xl mx-auto text-left">
          <div>
            <h4 className="font-semibold text-lg">How does Save A Plate work?</h4>
            <p className="text-gray-600">We partner with donors and redistribute surplus meals to people facing food insecurity through verified community partners.</p>
          </div>
          <div>
            <h4 className="font-semibold text-lg">How can I become a donor?</h4>
            <p className="text-gray-600">Click "Donate Now" and sign up to start donating food through our platform in a few easy steps.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6 space-y-8 text-center">
        <Image src="/logo.png" alt="Logo" width={80} height={80} className="mx-auto" />
        <div className="space-y-4">
          <p>Address: 123 Community Street, Food City</p>
          <p>Email: contact@saveaplate.com | Phone: +234 800 123 4567</p>
        </div>
        <Button className="bg-orange-500 text-white">Donate Now</Button>
        <p className="text-gray-400 text-sm">© 2025 Save A Plate. All rights reserved.</p>
      </footer>
    </main>
  );
}
