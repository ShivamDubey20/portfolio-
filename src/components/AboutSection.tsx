import { Globe, Palette, TrendingUp, Users, Zap, Shield } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Strategic Positioning',
    description: 'Position your brand online in a way that reflects your real-world success and attracts ideal customers.',
    color: 'text-emerald',
  },
  {
    icon: Palette,
    title: 'Custom Design',
    description: 'Every website built from scratch based on your industry, audience, and unique requirements.',
    color: 'text-violet',
  },
  {
    icon: TrendingUp,
    title: 'Growth Focused',
    description: 'Digital marketing and social media strategies that actually support growth—not just aesthetics.',
    color: 'text-amber',
  },
  {
    icon: Users,
    title: 'Deep Understanding',
    description: 'I take time to understand your business, customers, and goals before starting any project.',
    color: 'text-rose',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Efficient workflows that get your project live quickly without compromising on quality.',
    color: 'text-emerald',
  },
  {
    icon: Shield,
    title: 'Full Ownership',
    description: 'Complete accountability for every project. Your success is my reputation.',
    color: 'text-violet',
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="relative overflow-hidden">
      <div className="section-container">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div className="space-y-6 max-w-2xl">
            <span className="text-sm font-medium text-primary uppercase tracking-widest">Why Choose Me</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight">
              It's Easy To
              <br />
              <span className="gradient-text">Work With Me</span>
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-md lg:text-right">
            I adapt the solution around your vision, not the other way around. Share your ideas and expectations—I'll bring them to life.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-8 rounded-3xl glass hover-lift opacity-0 animate-fade-in"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl bg-secondary mb-6 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              
              <h3 className="font-display font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

              {/* Hover gradient border */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, hsl(var(--primary) / 0.1), hsl(var(--accent) / 0.1))',
                }}
              />
            </div>
          ))}
        </div>

        {/* Bottom statement */}
        <div className="mt-20 text-center">
          <p className="text-2xl md:text-3xl font-display font-medium text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            "Whether you want something{' '}
            <span className="text-foreground">minimal</span>,{' '}
            <span className="text-foreground">premium</span>,{' '}
            <span className="text-foreground">bold</span>, or{' '}
            <span className="text-foreground">highly functional</span>
            —we can build it exactly the way you want."
          </p>
        </div>
      </div>
    </section>
  );
};
