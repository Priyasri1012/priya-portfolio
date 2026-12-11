import { Navbar } from "@/components/layout/Navbar";
import { PageShell } from "@/components/layout/PageShell";
import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";

export default function HomePage() {
  return (
    <PageShell header={<Navbar />}>
      <Hero />
      <About />
    </PageShell>
  );
}
