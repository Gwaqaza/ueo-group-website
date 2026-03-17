import { Building2, Landmark, Factory, Building, Briefcase, Diamond } from "lucide-react";
import { useScrollAnimation, useStaggerAnimation } from "@/hooks/useScrollAnimation";

const industries = [
  {
    icon: Building2,
    name: "Banking & Financial Services",
    description: "Secure, compliant solutions for distinguished financial institutions",
  },
  {
    icon: Landmark,
    name: "Government & Public Sector",
    description: "Digital transformation for efficient public service delivery",
  },
  {
    icon: Factory,
    name: "Manufacturing & Logistics",
    description: "Streamlined operations and supply chain excellence",
  },
  {
    icon: Building,
    name: "Real Estate & Property Tech",
    description: "Innovative solutions for premium property management",
  },
  {
    icon: Briefcase,
    name: "SMEs & Scaling Enterprises",
    description: "Scalable foundations for ambitious growing businesses",
  },
];

export function IndustriesSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible, getStaggerStyle } = useStaggerAnimation<HTMLDivElement>(
    industries.length,
    { staggerDelay: 120 }
  );

  return (
    <section id="industries" className="py-20 sm:py-28 lg:py-40 section-dark relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      
      <div className="container-wide relative z-10">
        {/* Header */}
        <div 
          ref={headerRef}
          className={`text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-24 scroll-fade-up ease-luxury ${headerVisible ? 'visible' : ''}`}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold/40 shimmer-line" />
            <Diamond className="w-4 h-4 text-gold float" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              Industries We Serve
            </span>
            <Diamond className="w-4 h-4 text-gold float" style={{ animationDelay: '1s' }} />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold/40 shimmer-line" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-light text-white mb-8 tracking-tight">
            Cross-Industry <span className="italic font-normal">Expertise</span>
          </h2>
          <p className="text-lg text-white/50 leading-relaxed font-light">
            We bring refined sector knowledge to every engagement, understanding the
            unique challenges and opportunities within your industry.
          </p>
        </div>

        {/* Industries Grid */}
        <div 
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className={`group relative text-center p-8 border border-white/10 bg-white/[0.02] backdrop-blur-sm luxury-lift scroll-scale ${gridVisible ? 'visible' : ''}`}
              style={getStaggerStyle(index)}
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-4 h-4 border-l border-t border-gold/0 group-hover:border-gold/40 transition-all duration-700" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-r border-b border-gold/0 group-hover:border-gold/40 transition-all duration-700" />
              
              <div className="w-16 h-16 mx-auto border border-white/20 flex items-center justify-center mb-6 group-hover:border-gold/40 group-hover:pulse-glow transition-all duration-500">
                <industry.icon className="w-7 h-7 text-white/80 group-hover:text-gold transition-colors duration-500" />
              </div>
              
              <h3 className="font-medium text-white mb-3 text-base tracking-tight leading-tight">
                {industry.name}
              </h3>
              
              <p className="text-white/40 text-sm leading-relaxed font-light">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
