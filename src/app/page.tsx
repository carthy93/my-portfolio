"use client";

import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* Placeholder sections */}
        <section
          id="about"
          className="min-h-screen flex items-center justify-center bg-accent/50"
        >
          <h2 className="text-3xl font-bold">About Section (Coming Next)</h2>
        </section>

        <section
          id="projects"
          className="min-h-screen flex items-center justify-center"
        >
          <h2 className="text-3xl font-bold">Projects Section</h2>
        </section>

        <section
          id="contact"
          className="min-h-screen flex items-center justify-center bg-accent/50"
        >
          <h2 className="text-3xl font-bold">Contact Section</h2>
        </section>
      </main>
    </>
  );
}
