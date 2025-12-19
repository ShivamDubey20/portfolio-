'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Send, Mail, User, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        'service_i05xqft', // ✅ your service ID
        'template_med6xz6', // ✅ your template ID
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
          time: new Date().toLocaleString(),
        },
        'Buw5IVo-CyvTBxW1D' // ✅ your public key
      );

      toast.success("Message sent! I'll get back to you within 24 hours.");
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left */}
          <div className="space-y-8">
            <div className="space-y-6">
              <span className="text-sm font-medium text-primary uppercase tracking-widest">
                Get In Touch
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight">
                Let's Build
                <br />
                <span className="gradient-text">Something Great</span>
              </h2>
            </div>

            <p className="text-lg text-muted-foreground max-w-md">
              Ready to establish your online presence? Let’s discuss how I can
              help transform your business and drive real results from the
              internet.
            </p>

            <div className="space-y-4 pt-8">
              <a
                href="mailto:xshivamdubey@gmail.com"
                className="flex items-center gap-4 text-foreground hover:text-primary transition-colors group"
              >
                <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium">xshivamdubey@gmail.com</span>
                <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>

            <div className="pt-12 hidden lg:block">
              <span className="text-8xl font-display font-extrabold text-outline opacity-20">
                SAY HI
              </span>
            </div>
          </div>

          {/* Right - Form */}
          <div className="glass rounded-3xl p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Your Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className="w-full pl-12 pr-4 py-4 bg-secondary/50 border border-border rounded-xl focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@gmail.com"
                    className="w-full pl-12 pr-4 py-4 bg-secondary/50 border border-border rounded-xl focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground">
                  Project Details
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 text-muted-foreground w-5 h-5" />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell me about your project, goals, and timeline..."
                    className="w-full pl-12 pr-4 py-4 bg-secondary/50 border border-border rounded-xl focus:ring-2 focus:ring-primary/30 resize-none"
                  />
                </div>
              </div>

              {/* Button */}
              <Button
                type="submit"
                variant="gradient"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
