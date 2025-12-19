import { ArrowDownRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTypewriter } from '@/hooks/useTypewriter';
import heroImage from '@/assets/header-img.svg';

const services = ['Web Design', 'Digital Strategy', 'Brand Identity', 'Social Media', 'SEO Optimization'];

export const HeroBanner = () => {
  const typewriterText = useTypewriter(
    ['Visibility', 'Credibility', 'Growth'],
    100,
    60,
    2500
  );

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 gradient-mesh-bg" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Floating orbs */}
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-20 w-96 h-96 bg-accent/15 rounded-full blur-[120px] animate-float" style={{ animationDelay: '-3s' }} />

      <div className="section-container w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 opacity-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <span className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4 text-primary" />
                Available for Projects
              </span>
            </div>

            <div className="space-y-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold leading-[1.1] tracking-tight">
                I Build Digital
                <br />
                <span className="gradient-text">Experiences</span>
                <br />
                That Drive
              </h1>
              <div className="h-20 flex items-center">
                <span className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-primary">
                  {typewriterText}
                  <span className="animate-blink">_</span>
                </span>
              </div>
            </div>

            <p className="text-lg text-muted-foreground max-w-md leading-relaxed opacity-0 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Freelance digital consultant transforming offline success into powerful online presence. 
              High-quality websites, strategic marketing, and social media that actually works.
            </p>

            <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Button variant="gradient" size="lg" asChild>
                <a href="#contact">
                  Start a Project
                  <ArrowDownRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#work">View Work</a>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-12 pt-8 opacity-0 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <div>
                <div className="text-4xl font-display font-bold">5+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold">100%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold">2+</div>
                <div className="text-sm text-muted-foreground">Years Exp.</div>
              </div>
            </div>
          </div>

          {/* Right - Hero Image */}
          <div className="relative opacity-0 animate-scale-in hidden lg:block" style={{ animationDelay: '0.3s' }}>
            <div className="relative animate-float">
              <img
                src={heroImage}
                alt="Digital consultant hero"
                className="w-full max-w-xl mx-auto rounded-3xl"
              />
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent rounded-3xl" />
            </div>
          </div>
        </div>

        {/* Services marquee */}
        <div className="mt-24 -mx-6 overflow-hidden opacity-0 animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <div className="flex marquee">
            {[...services, ...services, ...services, ...services].map((service, i) => (
              <span
                key={i}
                className="flex items-center gap-4 px-8 text-2xl md:text-3xl font-display font-bold text-muted-foreground/30 whitespace-nowrap"
              >
                {service}
                <span className="w-3 h-3 rounded-full bg-primary/30" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
