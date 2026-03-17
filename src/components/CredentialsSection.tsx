import { Shield, Award, Globe, Diamond, CheckCircle } from "lucide-react";
import { useScrollAnimation, useStaggerAnimation } from "@/hooks/useScrollAnimation";

const frameworks = [
  {
    icon: Award,
    title: "TOGAF® 10 Certified",
    description:
      "Enterprise Architecture methodology ensuring structured, scalable, and future-proof digital solutions aligned with global standards.",
  },
  {
    icon: Shield,
    title: "BIZBOK® Framework",
    description:
      "Business Architecture Body of Knowledge integration for strategic capability mapping, value stream analysis, and organisational alignment.",
  },
  {
    icon: Globe,
    title: "B-BBEE Compliant",
    description:
      "Strong Broad-Based Black Economic Empowerment positioning, driving transformation objectives and competitive advantage in the South African market.",
  },
];

const highlights = [
  "South African market expertise",
  "Regulatory compliance focus",
  "Transformation-driven delivery",
  "Enterprise-grade standards",
  "Local economic alignment",
  "Skills development commitment",
];

export function CredentialsSection() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible, getStaggerStyle } = useStaggerAnimation<HTMLDivElement>(
    frameworks.length,
    { staggerDelay: 200 }
  );
  const { ref: highlightsRef, isVisible: highlightsVisible } = useScrollAnimation({ delay: 300 });

  return (
    <section id="credentials" className="py-20 sm:py-28 lg:py-40 bg-foreground text-primary-foreground">
      <div className="container-wide">
        {/* Header */}
        <div
          ref={headerRef}
          className={`text-center max-w-3xl mx-auto mb-12 sm:mb-16 lg:mb-20 scroll-fade-up ease-luxury ${headerVisible ? "visible" : ""}`}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <Diamond className="w-4 h-4 text-gold float" />
            <span className="text-gold text-xs font-medium tracking-luxury uppercase">
              Credentials & Compliance
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-8 tracking-tight">
            Built on <span className="italic font-normal">Global Standards</span>,
            <br />Rooted in <span className="italic font-normal">Local Excellence</span>
          </h2>

          <p className="text-lg text-primary-foreground/60 leading-relaxed font-light">
            Our services are anchored in internationally recognised frameworks and
            aligned with South Africa's transformation agenda, ensuring compliance,
            credibility, and competitive advantage.
          </p>
        </div>

        {/* Framework Cards */}
        <div
          ref={cardsRef}
          className={`grid md:grid-cols-3 gap-8 mb-20 scroll-fade-up ease-luxury ${cardsVisible ? "visible" : ""}`}
        >
          {frameworks.map((item, index) => (
            <div
              key={item.title}
              className={`group relative border border-primary-foreground/10 p-6 sm:p-10 bg-primary-foreground/5 luxury-lift scroll-fade-up ${cardsVisible ? "visible" : ""}`}
              style={getStaggerStyle(index)}
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-gold/30" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-gold/30" />

              <div className="w-14 h-14 border border-primary-foreground/10 flex items-center justify-center mb-8 group-hover:border-gold/40 group-hover:pulse-glow transition-all duration-500">
                <item.icon className="w-6 h-6 text-gold" />
              </div>

              <h3 className="text-xl font-medium mb-4 tracking-tight">
                {item.title}
              </h3>

              <p className="text-primary-foreground/60 leading-relaxed font-light text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Highlights Grid */}
        <div
          ref={highlightsRef}
          className={`border border-primary-foreground/10 p-6 sm:p-10 md:p-14 scroll-scale ease-luxury ${highlightsVisible ? "visible" : ""}`}
        >
          <h3 className="text-lg font-light mb-8 tracking-tight text-center">
            South African Market <span className="italic font-normal">Positioning</span>
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <div
                key={item}
                className={`flex items-center gap-4 scroll-fade-up ${highlightsVisible ? "visible" : ""}`}
                style={{ transitionDelay: `${400 + index * 80}ms` }}
              >
                <div className="w-7 h-7 border border-gold/30 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3.5 h-3.5 text-gold" />
                </div>
                <span className="text-primary-foreground/80 font-light text-sm">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
