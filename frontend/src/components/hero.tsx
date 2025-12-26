import { ArrowRight, Briefcase, Search, CheckCircle2, Star } from "lucide-react";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-12 md:pt-20 lg:pt-24 pb-16">
      {/* 1. Background Pattern (Grid + Radial Gradient) */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)] opacity-40"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          
          {/* --- LEFT COLUMN: Content --- */}
          <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">
            
            {/* Pill Badge */}
            <div className="mx-auto lg:mx-0 inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-100 transition-colors cursor-default">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2 animate-pulse"></span>
              #1 Job Platform in India
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl xl:text-7xl">
              Find the job that <br className="hidden lg:block" />
              <span className="relative inline-block text-blue-600">
                fits your life.
                {/* Underline decoration */}
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-blue-200" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto lg:mx-0 max-w-[600px] text-lg text-slate-600 md:text-xl leading-relaxed">
              Connect with over <span className="font-semibold text-slate-900">10,000+</span> top employers. We handle the complexity so you can focus on the opportunity.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href={"/jobs"}>
                <Button size={"lg"} className="w-full sm:w-auto text-base px-8 h-14 bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 rounded-xl">
                  <Search className="mr-2 h-5 w-5" />
                  Browse Jobs
                </Button>
              </Link>
              <Link href={"/about"}>
                <Button variant={"outline"} size={"lg"} className="w-full sm:w-auto text-base px-8 h-14 border-2 border-slate-200 hover:bg-slate-50 hover:text-blue-600 rounded-xl">
                  How it works
                </Button>
              </Link>
            </div>

            {/* Trust Indicators (Checkmarks) */}
            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500 h-4 w-4" /> Verified Companies
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500 h-4 w-4" /> No Hidden Fees
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500 h-4 w-4" /> Secure Apply
              </div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: Image & Floating Cards --- */}
          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none pt-10 lg:pt-0">
            
            {/* Background Blob behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-400/20 blur-[100px] rounded-full"></div>

            {/* Main Image Frame */}
            <div className="relative rounded-2xl border border-slate-200 bg-white/50 p-2 shadow-2xl backdrop-blur-sm transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="overflow-hidden rounded-xl aspect-[4/3] relative">
                 <img
                  src="/hero.jpeg"
                  className="object-cover w-full h-full"
                  alt="Happy employee"
                />
              </div>
            </div>

            {/* Floating Card 1: Success Stat */}
            <div className="absolute -left-4 top-10 md:-left-12 md:top-20 bg-white p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 flex items-center gap-3 animate-bounce [animation-duration:3s]">
              <div className="bg-green-100 p-2 rounded-full">
                <Briefcase className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-semibold">New Jobs</p>
                <p className="text-lg font-bold text-slate-900">+450 Daily</p>
              </div>
            </div>

             {/* Floating Card 2: Rating */}
            <div className="absolute -right-4 bottom-10 md:-right-8 md:bottom-20 bg-white p-4 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-slate-100 flex flex-col gap-2">
              <div className="flex items-center gap-1">
                 {[1,2,3,4,5].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                 ))}
              </div>
              <p className="text-xs text-slate-500 font-medium">Trusted by <span className="text-slate-900 font-bold">50k+</span> users</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;