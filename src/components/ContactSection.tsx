import { useState } from "react";
import { Mail, Phone, MapPin, Send, Diamond } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email address").max(255),
  company: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "solutions@ueogroup.co.za",
    href: "mailto:solutions@ueogroup.co.za",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+27 73 851 5362",
    href: "tel:+27738515362",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Gauteng, South Africa",
    subtext: "Serving Clients Nationwide",
  },
];

export function ContactSection() {
  const { toast } = useToast();
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const validatedData = contactSchema.parse(formData);
      
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      toast({
        title: "Message sent successfully",
        description: "We'll respond within 24 hours.",
      });
      
      setFormData({ name: "", email: "", company: "", message: "" });
      setErrors({});
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(newErrors);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 lg:py-40 section-dark relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent shimmer-line" />
      
      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-16 lg:gap-24">
          {/* Left Column - Info */}
          <div 
            ref={leftRef} 
            className={`scroll-fade-left ease-luxury ${leftVisible ? 'visible' : ''}`}
          >
            <div className="flex items-center gap-4 mb-8">
              <Diamond className="w-4 h-4 text-gold float" />
              <span className="text-gold text-xs font-medium tracking-luxury uppercase">
                Get In Touch
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-8 tracking-tight">
              Let's Build Your <span className="italic font-normal">Future</span>
            </h2>
            
            <p className="text-lg text-white/50 leading-relaxed mb-16 font-light">
              Ready to transform your business with technology? Contact us today
              and discover how UEO Group can help you achieve your digital
              transformation goals.
            </p>

            <div className={`space-y-8 stagger-children ${leftVisible ? 'visible' : ''}`}>
              {contactInfo.map((item, index) => (
                <div 
                  key={item.label} 
                  className="flex items-start gap-6"
                  style={{ transitionDelay: `${300 + index * 150}ms` }}
                >
                  <div className="w-14 h-14 border border-white/20 flex items-center justify-center flex-shrink-0 hover:border-gold/40 hover:pulse-glow transition-all duration-500">
                    <item.icon className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-gold/80 text-xs mb-2 tracking-luxury uppercase">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-white font-light hover:text-gold transition-colors duration-300 text-lg link-underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <>
                        <p className="text-white font-light text-lg">
                          {item.value}
                        </p>
                        {item.subtext && (
                          <p className="text-white/40 text-sm mt-1">
                            {item.subtext}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div 
            ref={rightRef} 
            className={`relative bg-white p-6 sm:p-10 lg:p-12 scroll-rotate ease-luxury ${rightVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-12 h-12 border-l border-t border-gold/30" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-r border-b border-gold/30" />
            
            <h3 className="text-2xl font-light text-foreground mb-10 tracking-tight">
              Send us a <span className="italic font-normal">message</span>
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  className={`bg-secondary/30 border-border h-14 text-base rounded-none font-light text-foreground placeholder:text-muted-foreground ${
                    errors.name ? "border-destructive" : ""
                  }`}
                />
                {errors.name && (
                  <p className="text-destructive text-sm mt-2">{errors.name}</p>
                )}
              </div>

              <div>
                <Input
                  name="email"
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={handleChange}
                  className={`bg-secondary/30 border-border h-14 text-base rounded-none font-light text-foreground placeholder:text-muted-foreground ${
                    errors.email ? "border-destructive" : ""
                  }`}
                />
                {errors.email && (
                  <p className="text-destructive text-sm mt-2">{errors.email}</p>
                )}
              </div>

              <div>
                <Input
                  name="company"
                  placeholder="Company Name (Optional)"
                  value={formData.company}
                  onChange={handleChange}
                  className="bg-secondary/30 border-border h-14 text-base rounded-none font-light text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <Textarea
                  name="message"
                  placeholder="How can we assist you? *"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className={`bg-secondary/30 border-border resize-none text-base rounded-none font-light text-foreground placeholder:text-muted-foreground ${
                    errors.message ? "border-destructive" : ""
                  }`}
                />
                {errors.message && (
                  <p className="text-destructive text-sm mt-2">{errors.message}</p>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-foreground hover:bg-foreground/90 text-background font-medium h-14 text-sm tracking-elegant uppercase rounded-none transition-all duration-500"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="ml-3 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
