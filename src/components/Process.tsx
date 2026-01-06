import { ClipboardList, PhoneCall, Wrench, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import site from "@/content/siteConfig";

const Process = () => {
  const iconMap = [ClipboardList, PhoneCall, Wrench];
  const steps = site.process.map((step, index) => ({
    icon: iconMap[index] || CheckCircle,
    step: `0${index + 1}`,
    title: step.title,
    description: step.desc,
  }));

  return (
    <section
      id="process"
      className="py-24 text-primary-foreground relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 15% 20%, rgba(200,164,93,0.12), transparent 35%), radial-gradient(circle at 80% 10%, rgba(183,146,78,0.1), transparent 30%), linear-gradient(135deg, #0B0B0D 0%, #121216 60%, #0B0B0D 100%)",
      }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-white/5 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary font-semibold uppercase tracking-wider text-sm">Our Process</span>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-4 mb-6 text-white">
            A Simple Path from Quote to Finish
            <span className="text-secondary font-semibold"> Without the Runaround</span>
          </h2>
          <p className="text-white/90 text-lg">
            Clear steps from first call to final walkthrough, so you always know what to expect.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-full h-px bg-white/10" />
              )}

              <div className="bg-card/95 rounded-2xl p-8 border border-border shadow-[0_10px_30px_rgba(2,8,23,0.35)] transition-colors h-full">
                {/* Step Number */}
                <span className="text-5xl font-bold text-primary/20">{step.step}</span>
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mt-4 mb-6 bg-gradient-gold shadow-md shadow-slate-900/20">
                  <step.icon className="w-7 h-7 text-primary-foreground" />
                </div>

                <h3 className="text-xl font-semibold mb-3 text-card-foreground">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button
            className="bg-gradient-gold hover:opacity-90 text-white shadow-lg shadow-slate-900/20 font-semibold h-12 px-8 transition duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary focus-visible:ring-offset-background"
            asChild
          >
            <a href={`tel:${site.phoneTel}`}>{site.contact.button}</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Process;
