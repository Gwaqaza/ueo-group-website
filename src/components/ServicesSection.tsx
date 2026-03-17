import { Cloud, Shield, BarChart3, Cog, Code, Headphones, Diamond } from "lucide-react";
import { useScrollAnimation, useStaggerAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Cloud,
    title: "SaaS & PaaS Solutions",
    description:
      "Bespoke cloud platforms and migration services, architected for enterprise-scale operations.",
  },
  {
    icon: Shield,
    title: "Enterprise Architecture & Cyber Security",
    description:
      "Future-proof frameworks with comprehensive security protocols aligned to your strategic vision.",
  },
  {
    icon: BarChart3,
    title: "Business Analysis",
    description:
      "Meticulous requirement gathering and stakeholder collaboration driving informed decisions.",
  },
  {
    icon: Cog,
    title: "Process Reengineering",
    description:
      "Refined workflows and intelligent automation eliminating operational inefficiencies.",
  },
  {
    icon: Code,
    title: "Software Development",
    description:
      "Tailored applications crafted with precision using Agile and DevOps methodologies.",
  },
  {
    icon: Headphones,
    title: "Support & Maintenance",
    description:
      "Round-the-clock concierge support ensuring uninterrupted system excellence.",
  },
];

export function ServicesSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible, getStaggerStyle } = useStaggerAnimation<HTMLDivElement>(
    services.length,
    { staggerDelay: 150 }
  );

  return (
    <section id="services" className="py-20 sm:py-28 lg:py-40 bg-secondary/30">
      <div className="container-wide">
        {/* Header */}
        <div 
          ref={headerRef} 
          className={`text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-24 scroll-fade-up ease-luxury ${headerVisible ? 'visible' : ''}`}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold/60 shimmer-line" />
            <Diamond className="w-4 h-4 text-gold float" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              Our Services
            </span>
            <Diamond className="w-4 h-4 text-gold float" style={{ animationDelay: '1s' }} />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold/60 shimmer-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-light text-foreground mb-8 tracking-tight">
            Comprehensive <span className="italic font-normal">Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed font-light">
            Exclusive IT solutions meticulously crafted to transform your business
            operations and cultivate sustainable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div 
          ref={gridRef} 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative bg-card border border-border p-6 sm:p-10 luxury-lift luxury-border scroll-rotate ${gridVisible ? 'visible' : ''}`}
              style={getStaggerStyle(index)}
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-l border-t border-gold/0 group-hover:border-gold/30 transition-all duration-700" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-r border-b border-gold/0 group-hover:border-gold/30 transition-all duration-700" />
              
              <div className="w-16 h-16 border border-border flex items-center justify-center mb-8 group-hover:border-gold/40 group-hover:pulse-glow transition-all duration-500">
                <service.icon className="w-7 h-7 text-foreground group-hover:text-gold transition-colors duration-500" />
              </div>
              
              <h3 className="text-xl font-medium text-foreground tracking-tight mb-4">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed font-light">
                {service.description}
              </p>
              
              <div className="mt-8 w-8 h-px bg-border group-hover:w-16 group-hover:bg-gold/40 transition-all duration-700 ease-luxury" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
