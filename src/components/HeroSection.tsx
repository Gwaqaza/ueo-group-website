import { ArrowRight, Diamond } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroVideo from "@/assets/hero-video.mp4";

export function HeroSection() {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover">
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-black-deep/80 via-black/70 to-black-light/60" />

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      {/* Decorative Frame Corners */}
      <div className="hidden sm:block absolute top-8 left-8 w-24 h-24 border-l border-t border-gold/20" />
      <div className="hidden sm:block absolute top-8 right-8 w-24 h-24 border-r border-t border-gold/20" />
      <div className="hidden sm:block absolute bottom-8 left-8 w-24 h-24 border-l border-b border-gold/20" />
      <div className="hidden sm:block absolute bottom-8 right-8 w-24 h-24 border-r border-b border-gold/20" />

      {/* Content */}
      <div className="relative z-10 container-wide py-20 sm:py-28 lg:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Premium Badge */}
          <div className="opacity-0 animate-fade-in animate-fill-both mb-10">
            <div className="inline-flex items-center gap-3 px-6 py-2.5 border border-gold/30 rounded-none bg-gold/5 backdrop-blur-sm">
              <Diamond className="w-4 h-4 text-gold" />
              <span className="text-gold text-xs font-medium tracking-luxury uppercase">Premier IT Consultancy</span>
              <Diamond className="w-4 h-4 text-gold" />
            </div>
          </div>

          <h1 className="opacity-0 animate-fade-in animate-fill-both animate-delay-100 text-3xl sm:text-5xl lg:text-7xl xl:text-8xl font-light text-white leading-[1.1] mb-6 sm:mb-8 tracking-tight">
            Driving Digital <span className="text-gradient font-normal italic">Excellence</span>
            <br />
            <span className="text-white/90 font-extralight">Through Strategic Innovation</span>
          </h1>

          {/* Gold Divider */}
          <div className="opacity-0 animate-fade-in animate-fill-both animate-delay-200 flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold/60" />
            <Diamond className="w-3 h-3 text-gold/60" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <p className="opacity-0 animate-fade-in animate-fill-both animate-delay-200 text-base sm:text-lg lg:text-xl text-white/60 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed font-light px-2">
            United Excellency of Operations (UEO) Group partners with distinguished organisations to craft bespoke
            digital solutions that elevate performance and accelerate growth.
          </p>

          <div className="opacity-0 animate-fade-in animate-fill-both animate-delay-300 flex flex-col sm:flex-row gap-5 justify-center">
            <Button
              size="lg"
              onClick={() => handleScroll("#contact")}
              className="btn-luxury bg-gold hover:bg-gold-dark text-black font-medium px-8 sm:px-12 py-6 sm:py-8 text-xs sm:text-sm tracking-elegant uppercase rounded-none group transition-all duration-500 hover:shadow-lg hover:shadow-gold/20"
            >
              Begin Your Transformation
              <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => handleScroll("#services")}
              className="border-white/20 text-gold hover:bg-white/5 hover:border-gold/40 font-medium px-8 sm:px-12 py-6 sm:py-8 text-xs sm:text-sm tracking-elegant uppercase rounded-none transition-all duration-500"
            >
              Explore Services
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in animate-fill-both animate-delay-500">
          <div className="flex flex-col items-center gap-3">
            <span className="text-gold/60 text-xs tracking-luxury uppercase">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-gold/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
