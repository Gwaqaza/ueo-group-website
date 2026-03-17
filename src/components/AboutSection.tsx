import { Quote, Diamond } from "lucide-react";
import { useScrollAnimation, useStaggerAnimation } from "@/hooks/useScrollAnimation";

const methodology = [
  {
    step: "01",
    title: "Discover",
    description: "In-depth analysis and strategic planning to understand your unique vision",
  },
  {
    step: "02",
    title: "Design",
    description: "Bespoke solution architecture tailored to your exacting requirements",
  },
  {
    step: "03",
    title: "Develop",
    description: "Agile development with iterative delivery and continuous refinement",
  },
  {
    step: "04",
    title: "Deploy",
    description: "Seamless implementation with minimal disruption to operations",
  },
  {
    step: "05",
    title: "Support",
    description: "Ongoing optimisation and dedicated support for sustained excellence",
  },
];

export function AboutSection() {
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible, getStaggerStyle } = useStaggerAnimation<HTMLDivElement>(
    methodology.length,
    { staggerDelay: 150, delay: 200 }
  );

  return (
    <section id="about" className="py-20 sm:py-28 lg:py-40 bg-secondary/30">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-start">
          {/* Left Column - About */}
          <div 
            ref={leftRef} 
            className={`scroll-fade-left ease-luxury ${leftVisible ? 'visible' : ''}`}
          >
            <div className="flex items-center gap-4 mb-8">
              <Diamond className="w-4 h-4 text-gold float" />
              <span className="text-gold text-xs font-medium tracking-luxury uppercase">
                About UEO Group
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-8 tracking-tight">
              Building Digital <span className="italic font-normal">Capabilities</span> for Tomorrow
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-12 font-light">
              United Excellency of Operations (UEO) Group is a premier South African
              IT consultancy driving digital transformation through strategic
              innovation. We specialise in SaaS, PaaS, Enterprise Architecture,
              Business Analysis, Process Reengineering, and End-to-End Software
              Development & Support.
            </p>

            {/* Leadership Quote */}
            <div className={`relative border border-border p-6 sm:p-10 bg-card scroll-scale ease-luxury ${leftVisible ? 'visible' : ''}`} style={{ transitionDelay: '300ms' }}>
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-gold/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-gold/30" />
              
              <Quote className="w-10 h-10 text-gold/30 mb-6" />
              
              <p className="text-foreground leading-relaxed mb-8 text-lg font-light italic">
                "At UEO Group, we don't just build systems—we build capabilities.
                Through clarity, collaboration, and cutting-edge technology, we
                empower businesses to thrive in a digital-first world."
              </p>
              
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-foreground flex items-center justify-center">
                  <span className="text-background font-medium text-lg">LM</span>
                </div>
                <div>
                  <p className="font-medium text-foreground text-lg tracking-tight">
                    Lifa Ennocent Mokoena
                  </p>
                  <p className="text-muted-foreground text-sm tracking-wide">
                    Lead Enterprise / Business Architect
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Methodology */}
          <div 
            ref={rightRef} 
            className={`lg:pt-16 scroll-fade-right ease-luxury ${rightVisible ? 'visible' : ''}`}
          >
            <h3 className="text-2xl font-light text-foreground mb-12 tracking-tight">
              Our <span className="italic font-normal">Methodology</span>
            </h3>
            
            <div className="space-y-8">
              {methodology.map((item, index) => (
                <div
                  key={item.step}
                  className={`flex gap-6 group scroll-fade-up ${rightVisible ? 'visible' : ''}`}
                  style={getStaggerStyle(index)}
                >
                  <div className="flex-shrink-0 w-16 h-16 border border-border flex items-center justify-center group-hover:border-gold/40 group-hover:pulse-glow transition-all duration-500">
                    <span className="font-light text-foreground text-lg tracking-wide group-hover:text-gold transition-colors duration-500">
                      {item.step}
                    </span>
                  </div>
                  <div className="pt-1">
                    <h4 className="font-medium text-foreground text-lg mb-2 tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
