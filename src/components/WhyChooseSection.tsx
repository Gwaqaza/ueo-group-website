import { CheckCircle, Award, Users, Zap, Target, Diamond } from "lucide-react";
import { useScrollAnimation, useStaggerAnimation } from "@/hooks/useScrollAnimation";

const reasons = [
  {
    icon: Users,
    title: "Cross-Industry Expertise",
    description:
      "Deep knowledge across banking, government, manufacturing, real estate, and enterprises.",
  },
  {
    icon: Zap,
    title: "Agile, Waterfall & DevOps",
    description:
      "Flexible delivery methodologies adapted to your exacting project requirements.",
  },
  {
    icon: Target,
    title: "End-to-End Ownership",
    description:
      "Complete project accountability from discovery through ongoing support.",
  },
  {
    icon: Users,
    title: "Stakeholder Collaboration",
    description:
      "Close partnership with your teams ensuring alignment and buy-in.",
  },
  {
    icon: Award,
    title: "Proven Enterprise Track Record",
    description:
      "Successful delivery for distinguished organisations across South Africa.",
  },
];

const values = [
  "Transparent communication",
  "On-time delivery",
  "Cost-effective solutions",
  "Long-term partnership",
];

export function WhyChooseSection() {
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible, getStaggerStyle } = useStaggerAnimation<HTMLDivElement>(
    reasons.length,
    { staggerDelay: 120 }
  );

  return (
    <section id="why-us" className="py-20 sm:py-28 lg:py-40 bg-card">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24 items-start">
          {/* Left Column - Content */}
          <div 
            ref={leftRef} 
            className={`scroll-fade-left ease-luxury ${leftVisible ? 'visible' : ''}`}
          >
            <div className="flex items-center gap-4 mb-8">
              <Diamond className="w-4 h-4 text-gold float" />
              <span className="text-gold text-xs font-medium tracking-luxury uppercase">
                Why Choose UEO
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-foreground mb-8 tracking-tight">
              Your Trusted <span className="italic font-normal">Partner</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-12 font-light">
              We combine technical excellence with business acumen to deliver
              solutions that create lasting value. Our commitment to quality and
              collaboration sets us apart in the industry.
            </p>

            <div className={`grid sm:grid-cols-2 gap-5 stagger-children ${leftVisible ? 'visible' : ''}`}>
              {values.map((item, index) => (
                <div 
                  key={item} 
                  className="flex items-center gap-4"
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div className="w-8 h-8 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-gold" />
                  </div>
                  <span className="text-foreground font-light">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Cards */}
          <div 
            ref={rightRef} 
            className={`space-y-5 scroll-fade-right ease-luxury ${rightVisible ? 'visible' : ''}`}
          >
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className={`group flex gap-4 sm:gap-6 p-5 sm:p-8 border border-border bg-secondary/30 luxury-lift scroll-fade-up ${rightVisible ? 'visible' : ''}`}
                style={getStaggerStyle(index)}
              >
                <div className="flex-shrink-0 w-14 h-14 border border-border flex items-center justify-center group-hover:border-gold/40 group-hover:pulse-glow transition-all duration-500">
                  <reason.icon className="w-6 h-6 text-foreground group-hover:text-gold transition-colors duration-500" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2 tracking-tight">
                    {reason.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed font-light">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
