"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import {ArrowRight, ArrowUpRight, CirclePlus, Facebook, Github, Heart, Instagram, MapPin, Search, Truck, Twitter, Users } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Input } from "@/components/ui/input";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { Card, CardContent } from "@/components/ui/card";

const cards = [
  {
    title: "Card 1",
    description: "This is card 1 description",
    src: "https://via.placeholder.com/150",
    ctaText: "Learn More",
    ctaLink: "#",
  },
  {
    title: "Card 2",
    description: "This is card 2 description",
    src: "https://via.placeholder.com/150",
    ctaText: "Learn More",
    ctaLink: "#",
  },
];

  const services = [
    {
      title: "Food Donation Matching",
      icon: Heart,
      shortDesc: "Connect surplus food with those in need",
      fullDesc:
        "Our intelligent matching system connects food donors with nearby recipients in real-time. We ensure optimal distribution based on location, food type, and urgency to minimize waste and maximize impact.",
    },
    {
      title: "Logistics Coordination",
      icon: Truck,
      shortDesc: "Efficient pickup and delivery network",
      fullDesc:
        "Professional coordination of pickup and delivery schedules with our network of volunteer drivers. We optimize routes, manage timing, and ensure food safety throughout the entire transportation process.",
    },
    {
      title: "Surplus Food Tracking",
      icon: Search,
      shortDesc: "Monitor and track food donations",
      fullDesc:
        "Advanced tracking system that monitors food donations from source to destination. Real-time updates on pickup status, delivery progress, and recipient confirmation ensure complete transparency.",
    },
    {
      title: "Impact Reports",
      icon: Users,
      shortDesc: "Measure your community impact",
      fullDesc:
        "Comprehensive analytics and reporting on your food rescue impact. Track meals saved, waste reduced, people fed, and environmental benefits to showcase the difference you're making in your community.",
    },
  ]

const items = [
  {
    id: '1',
    title: "Who can donate food?",
    content:
      "Anyone with safe, edible surplus food can donate. This includes individuals, restaurants, grocery stores, event organizers, and food vendors. Just make sure the food is properly stored and within its safe consumption period.",
  },
  {
    id: '2',
    title: "How do you ensure the food is safe?",
    content:
      "We follow strict food safety guidelines and work only with verified donors. All food must be properly packaged, labeled with dates, and stored at appropriate temperatures during pickup and delivery.",
  },
  {
    id: '3',
    title: "Is there a cost to use the platform?",
    content:
      "No, our platform is completely free for donors and recipients. We're supported by community partnerships and grants to keep food rescue accessible to everyone.",
  },
  {
    id: '4',
    title: "Where does the food go?",
    content:
       "Donated food goes directly to individuals and families in need, local food banks, shelters, and community organizations that serve vulnerable populations in your area.",
  },
  {
    id: '5',
    title: "What kind of food can I donate?",
    content:
      "We accept fresh produce, prepared meals, packaged goods, and baked items that are safe for consumption. Items must be properly stored and within their expiration dates.",
  },
  {
    id: '6',
    title: "How do pickups and deliveries work?",
    content:
      "Once you post a donation, our volunteer drivers will coordinate pickup times with you. They handle safe transport and delivery to recipients, keeping you updated throughout the process.",
  },
];
const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
      duration: 0.4,
    },
  }),
};
  function ServicePill({ label }: { label: string }) {
  return (
  <div className="flex flex-col items-center justify-start gap-2 pt-8 text-center">
  <span className="h-2 w-2 rounded-full bg-white" />
  <span className="text-sm font-semibold">{label}</span>
  </div>
  )
  }

export default function Home() {
  const [active, setActive] = useState<null | { title: string, description: string, src: string, ctaText: string, ctaLink: string }>(null);
   const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));
  
  return (
    <main className=" mt-0 pt-0 outline-0 bg-white">

      <Navbar />
      {/* Hero Section */}
      <section className="py-18 px-6 text-center space-y-6 m-0 p-0 outline-0">
        <h1 className="text-5xl font-semibold max-w-3xl mx-auto">
          Together, We Can <span className="text-orange-400">End Food <br /> Waste</span> and <span className="text-orange-400">Fight Hunger</span>
        </h1> 
        <p className="text-gray-700 max-w-xl mx-auto">
          Good food gets wasted while many people go hungry. Save A Plate connects donors, drivers, and communities to rescue and deliver surplus food safely and fast.
        </p>
        <span className="border-y border-l-black-500 rounded-2xl m-4 p-3 ">
          <MapPin className="inline-block w-5 h-5 bg-black-500" />
          <input
            type="text"
            placeholder="Enter your Location"
            className="border-none border-black-300 rounded-full pl-2 py-3"
          />
          <Button className="bg-[#F7931E] hover:bg-orange-600 text-white  px-8 py-6 rounded-full">Donate Now</Button>
        </span>
        <div className="outline-0 m-0 p-0 space-x-0 space-y-0 sm:h-[100px] lg:h-[650px]">
          <Image src="/Frame.svg" alt="Food" width={100} height={50} className="w-full mt-0 z-10" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative bg-gradient-to-br from-white to-gray-50 py-20 px-6">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
  
        <div className="grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-10 mt-20">
            {/* Donation Box Image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-[#F7931E] rounded-2xl p-6 shadow-lg"
            >
              <img
                src="/aboutus1.png"
                alt="Donation Box"
                className="w-full object-contain"
              />
            </motion.div>

            {/* Best Ratings Card */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-gray-100 rounded-xl shadow-lg p-4"
            >
              <p className="text-sm font-semibold text-gray-700 mb-2">Best Ratings</p>
              <div className="flex gap-1 text-xl">
                <span>😠</span>
                <span>😢</span>
                <span>😐</span>
                <span>😊</span>
                <span>🤩</span>
              </div>
            </motion.div>
          </div>

          {/* Grid 2: Stats Card + World Map Image */}
          <div className="flex flex-col gap-10">
            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <h4 className="text-[#F7931E] font-bold text-xl">30,000+</h4>
                <span className="text-green-500">↑</span>
              </div>
              <p className="text-xs text-gray-600 mb-3">
                Food rescued in July 2021 with 5-star feedback from grateful communities.
              </p>
              {/* Avatar rows */}
              <div className="flex -space-x-1 mb-1">
                {[1,2,3,4,5].map((i) => (
                  <div key={i} className="w-6 h-6 bg-gray-300 rounded-full border-2 border-white"></div>
                ))}
              </div>
              <div className="flex -space-x-1">
                {[6,7,8,9,10].map((i) => (
                  <div key={i} className="w-6 h-6 bg-gray-400 rounded-full border-2 border-white"></div>
                ))}
              </div>
            </motion.div>

            {/* World Map Image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-[#F7931E] rounded-2xl p-6 shadow-lg relative"
            >
              {/* Connecting dotted line */}
              <div className="absolute -left-6 top-1/2 w-6 h-0.5 border-t-2 border-dotted border-blue-300 opacity-50"></div>
              <img
                src="/aboutus2.png"
                alt="World Map"
                className="w-full object-contain"
              />
            </motion.div>
          </div>
        </div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold text-[#F7931E] ">ABOUT US</h2>
          <p className="text-gray-700 leading-relaxed">
            <span className="font-bold text-lg">Save A Plate</span> is a tech-powered platform that connects food 
            donors, volunteer drivers, and communities in need. We recover 
            surplus food and deliver it safely and quickly to reduce waste and 
            fight hunger one plate at a time.
          </p>
          <Button className="bg-[#F7931E] hover:bg-orange-600 text-white  px-6 py-6 rounded-sm shadow-md">
            Explore More
          </Button>
        </motion.div>
      </div>
      </section>

      {/* How It Works Section */}
      <section id="services" className="px-4 py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-semibold text-[#F7931E]  mb-4">Watch How Save A Plate Works</h2>
            <p className="text-gray-600 text-pretty w-1/2 text-center mx-auto">
              See how we connect food donors, drivers, and communities to rescue and deliver surplus food safely and
              fast, safe, and with impact.
            </p>
          </div>

          {/* Video Section */}
          <div className="bg-orange-500 rounded-3xl p-12 text-white relative overflow-hidden mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center relative z-10">
              <div>
                <h3 className="text-3xl font-bold mb-4">From Surplus to Service</h3>
                <p className="text-orange-100 mb-6">
                  Watch our simple process that turns food waste into community support through our network of dedicated
                  volunteers.
                </p>
                <Button className="bg-white text-orange-500 hover:bg-gray-100 rounded-full px-6">▶ Watch Video</Button>
              </div>
              <div className="relative">
                <div className="bg-orange-400 rounded-2xl p-6 relative overflow-hidden">
                  <div className="flex items-end justify-between">
                    <div className="w-16 h-20 bg-orange-600 rounded-t-lg"></div>
                    <div className="w-24 h-16 bg-white rounded-lg flex items-center justify-center">
                      <Truck className="w-8 h-8 text-orange-500" />
                    </div>
                    <div className="w-12 h-16 bg-orange-600 rounded-full"></div>
                  </div>
                  <div className="absolute bottom-2 left-2 w-8 h-8 bg-[#FEF4E8] rounded-full"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 bg-[#FEF4E8] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h3 className="text-xl text-[#F7931E] font-semibold mb-2 tracking-wider">S e r v i c e s</h3>
            <h2 className="text-4xl font-semibold text-gray-900 mb-16">A Wide Range of Save A Plate Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <Card className="bg-orange-50 border border-orange-100 rounded-2xl p-8 text-center group hover:shadow-lg transition-all duration-300 mb-1">
                    <CardContent className="p-0">
                      <div className="mb-6 h-44 w-72">
                        <Image src={"/Group.png"} alt="Group" width={250} height={206} className="object-coverrounded-xl flex items-center justify-center" />
                      </div>
                    </CardContent>
                </Card>
                <h4 className="text-lg font-bold text-left mb-2">Food Donation Matching</h4>
                <p className="text-gray-600 mb-6 text-pretty text-left">
                  Bridging the gap between generous donors and communities in need by making it easy to share surplus
                  food where it matters most.
                </p>
                <Button className="w-full border-orange-300 text-orange-400 hover:bg-orange-400 hover:text-white hover:border-orange-400 rounded px-6 bg-transparent border transition-all duration-300">
                  Explore More <ArrowUpRight />
                </Button>
              </div>
              <div>
                <Card className="bg-orange-50 border border-orange-50 rounded-2xl p-8 text-center group hover:shadow-lg transition-all duration-300 mb-1">
                    <CardContent className="p-0">
                      <div className="mb-6 items-center justify-center mx-auto h-44 w-72">
                        <Image src={"/delivery.png"} alt="Group" width={250} height={206} className="object-cover rounded-xl flex items-center justify-center" />
                      </div>
                    </CardContent>
                </Card>
                <h4 className="text-lg font-bold text-left mb-2">Logistics Coordination</h4>
                <p className="text-gray-600 mb-6 text-pretty text-left">
                  Working with volunteer and professional drivers to guarantee food is safely picked up, transported,
                    and delivered on time.
                </p>
                <Button className="w-full border-orange-300 text-orange-400 hover:bg-orange-400 hover:text-white hover:border-orange-400 rounded px-6 bg-transparent border transition-all duration-300">
                  Explore More <ArrowUpRight />
                </Button>
              </div>
              <div>
                <Card className="bg-orange-50 border border-orange-50 rounded-2xl p-8 text-center group hover:shadow-lg transition-all duration-300 mb-1">
                    <CardContent className="p-0">
                      <div className="mb-6 h-44 w-72">
                        <Image src={"/navigation.png"} alt="navigation" width={200} height={206} className="object-cover rounded-xl flex items-center justify-center" />
                      </div>
                    </CardContent>
                </Card>
                <h4 className="text-lg font-bold text-left mb-2">Surplus Food Tracking</h4>
                <p className="text-gray-600 mb-6 text-pretty text-left">
                  Using real-time tools to monitor donated food, reduce waste, and ensure every item is accounted for
                    from start to finish.
                </p>
                <Button className="w-full border-orange-300 text-orange-400 hover:bg-orange-400 hover:text-white hover:border-orange-400 rounded px-6 bg-transparent border transition-all duration-300">
                  Explore More <ArrowUpRight />
                </Button>
              </div>
            </div>
          </div>
          
        </div>
      </section>
      

      {/* FAQ Section */}
       <section className="py-12 md:py-16">
      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 text-center">
          <motion.h2
            className="mb-4 text-3xl font-semibold text-[#F7931E] tracking-tight md:text-4xl"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Frequently asked{' '}
            <span className="bg-[#F7931E] bg-clip-text text-transparent font-semibold">
              questions
            </span>
          </motion.h2>
          <motion.p
            className="text-muted-foreground mx-auto max-w-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Curious how it works? Get quick answers on donating, receiving, and deliveries.
          </motion.p>
        </div>
        <motion.div
          className="relative mx-auto max-w-3xl mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {/* Decorative gradient */}
          {/* <div className="bg-primary/10 absolute -top-4 -left-4 -z-10 h-72 w-72 rounded-full blur-3xl" />
          <div className="bg-primary/10 absolute -right-4 -bottom-4 -z-10 h-72 w-72 rounded-full blur-3xl" /> */}
          <Accordion
            type="single"
            collapsible
            className="w-full p-2"
            defaultValue="1"
          >
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                custom={index}
                variants={fadeInAnimationVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <AccordionItem
                  value={item.id}
                  className={cn(
                    'my-1 overflow-hidden rounded-lg border-none px-2 shadow-sm transition-all',
                    'data-[state=open]:bg-card/80 data-[state=open]:shadow-md',
                  )}
                >
                  <AccordionPrimitive.Header className="flex">
                    <AccordionPrimitive.Trigger
                      className={cn(
                        'group flex flex-1 items-center justify-between gap-4 py-4 text-left text-base font-medium',
                        'hover:text-primary transition-all duration-300 outline-none',
                        'focus-visible:ring-primary/50 focus-visible:ring-2',
                        'data-[state=open]:text-primary',
                      )}
                    >
                      {item.title}
                      <CirclePlus
                        size={24}
                        className={cn(
                          'text-primary/70 shrink-0 transition-transform duration-300 ease-out',
                          'group-data-[state=open]:rotate-45 rounded-full p-0.5 text-orange-400',
                        )}
                        aria-hidden="true"
                      />
                    </AccordionPrimitive.Trigger>
                  </AccordionPrimitive.Header>
                  <AccordionContent
                    className={cn(
                      'text-muted-foreground overflow-hidden pt-0 pb-4',
                      'data-[state=open]:animate-accordion-down',
                      'data-[state=closed]:animate-accordion-up',
                    )}
                  >
                    <div className="border-border/30 border-t pt-3">
                      {item.content}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Still have questions section */}
          <div className="bg-orange-50 rounded-3xl p-8 text-center mt-4">
            <div className="flex justify-center mb-6">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 bg-gray-300 rounded-full border-2 border-white"></div>
                <div className="w-10 h-10 bg-gray-400 rounded-full border-2 border-white"></div>
                <div className="w-10 h-10 bg-gray-500 rounded-full border-2 border-white"></div>
              </div>
            </div>
            <h3 className="text-bold font-bold text-gray-900 mb-2">Still have questions?</h3>
            <p className="text-gray-600 mb-6">
              Can't find the answer you're looking for? Please chat to our friendly team.
            </p>
            <Button className="bg-[#F7931E] hover:bg-orange-600 text-white px-6 rounded-md">Get in touch</Button>
          </div>
      </div>
    </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-zinc-800 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-neutral-800 rounded-lg flex items-center justify-center">
                  <Image src="/Saplogo.svg" alt="Logo" className="text-white" width={60} height={70} />
                </div>
              </div>
              <p className="text-gray-400 text-pretty mb-4">
                Connecting communities, reducing food waste, and feeding those in need.
              </p>
              <div className="flex space-x-4">
                <Facebook className="text-white-400"/>
                <Twitter className="text-white-400"/>
                <Instagram className="text-white-400"/>
                <Github className="text-white-400"/>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Career
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Help</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Customer Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Delivery Details
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletters</h4>
              <div className="flex-col gap-2">
                <Input
                  placeholder="Enter your email address"
                  className="bg-zinc-800 border-gray-700 text-white placeholder-gray-400 mb-2"
                />
                <Button className="bg-[#F7931E] hover:bg-orange-600 text-white px-4 rounded-lg w-full">Subscribe Now</Button>
              </div>
            </div>
          </div>
          <hr className="border-white-700" />
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; Copyright 2024. All Rights Reserved by Save A Plate</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
