import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Founders from "@/src/components/Founders";
import About from "@/src/components/About";
import Contact from "@/src/components/Contact";
import Services from "@/src/components/Services";
import Vision from "@/src/components/Vison";
import Footer from "@/src/components/Footer";
import LearningRoadmap from "@/src/components/LearningRoadmap";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between">
      <div>
        {/* ================= Fixed Navigation ================= */}
        <Navbar />

        {/* ================= Main Content ================= */}
        <main className="w-full md:pl-24 transition-all duration-300">
          {/* ================= Hero ================= */}
          <section id="home" className="relative w-full scroll-mt-20 pt-20 md:pt-0">
            <Hero />
          </section>

          {/* ================= About ================= */}
          <section id="about" className="relative w-full scroll-mt-20 pt-20 md:pt-24">
            <About />
          </section>

          {/* ================= Services ================= */}
          <section id="services" className="relative w-full scroll-mt-20 pt-20 md:pt-24">
            <Services />
          </section>
   {/* ================= Services ================= */}
          <section id="courses" className="relative w-full scroll-mt-20 pt-20 md:pt-24">
            <LearningRoadmap />
          </section>
          {/* ================= Vision ================= */}
          <section id="vision" className="relative w-full scroll-mt-20 pt-20 md:pt-24">
            <Vision />
          </section>

          {/* ================= Founders ================= */}
          <section id="founders" className="relative w-full scroll-mt-20 pt-20 md:pt-24">
            <Founders />
          </section>

          {/* ================= Contact ================= */}
          <section id="contact" className="relative w-full scroll-mt-20 pt-20 md:pt-24 pb-20 md:pb-0">
            <Contact />
          </section>
        </main>
      </div>

      {/* ================= Footer ================= */}
      <div className="w-full md:pl-24">
        <Footer />
      </div>
    </div>
  );
}