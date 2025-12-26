"use client";
import Hero from "@/components/hero";
import Loading from "@/components/loading";
import { Button } from "@/components/ui/button";
import { useAppData } from "@/context/AppContext";
import React from "react";

const Home = () => {
  const { loading } = useAppData();
  if (loading) return <Loading />;
  return (
    <div>
      <Hero />
    </div>
  );
};

export default Home;
