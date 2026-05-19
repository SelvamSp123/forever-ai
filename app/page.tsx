"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import Gallery from "@/components/Gallery";
import Videos from "@/components/Videos";
import Countdown from "@/components/Countdown";
import Proposal from "@/components/Proposal";
import Wishes from "@/components/Wishes";
import Pricing from "@/components/Pricing";
import Templates from "@/components/Templates";
import Dashboard from "@/components/Dashboard";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import Particles from "@/components/Particles";
import MouseGlow from "@/components/MouseGlow";
import MusicButton from "@/components/MusicButton";
import Modal from "@/components/Modal";
import Celebration from "@/components/Celebration";
import { useState } from "react";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  return (
    <main>
      <Cursor />
      <Particles />
      <MouseGlow />
      <Navbar onOpenModal={() => setShowModal(true)} />
      <Hero />
      <Timeline />
      <Gallery />
      <Videos />
      <Countdown />
      <Proposal onYes={() => setShowCelebration(true)} />
      <Wishes />
      <Pricing onOpenModal={() => setShowModal(true)} />
      <Templates />
      <Dashboard />
      <Footer />
      <MusicButton />
      {showModal && <Modal onClose={() => setShowModal(false)} />}
      {showCelebration && <Celebration onClose={() => setShowCelebration(false)} />}
    </main>
  );
}
