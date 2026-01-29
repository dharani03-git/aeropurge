import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Building2,
  MessageSquare,
  CheckCircle2
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { GlassCard } from '@/components/ui/GlassCard';
import { PageHeader, SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedBackground } from '@/components/ui/AnimatedBackground';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import summaryBg from '@/assets/summary_bg.png';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required').max(100),
  email: z.string().email('Valid email required').max(255),
  phone: z.string().optional(),
  organization: z.string().optional(),
  interest: z.string().min(1, 'Please select your interest'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      organization: '',
      interest: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: 'Message Sent',
      description: 'Thank you for your inquiry. Our team will respond within 24-48 hours.',
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatedBackground backgroundImage={summaryBg} />
      <Navbar />

      <PageHeader
        badge="Contact"
        title="Request a Briefing"
        subtitle="Connect with our investor relations team for detailed discussions"
      />

      <section className="py-16 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Contact Form */}
            <div>
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <GlassCard variant="neon" padding="lg" className="text-center">
                    <div className="w-20 h-20 rounded-full bg-neon-green/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-neon-green" />
                    </div>
                    <h2 className="font-display text-2xl font-bold mb-4">
                      Thank You!
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      Your inquiry has been received. Our investor relations team will
                      contact you within 24-48 business hours.
                    </p>
                    <Link to="/">
                      <Button variant="outline" className="neon-border-cyan">
                        Return to Home
                      </Button>
                    </Link>
                  </GlassCard>
                </motion.div>
              ) : (
                <GlassCard padding="lg">
                  <h2 className="font-display text-2xl font-bold mb-6">Send Us a Message</h2>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="John Doe"
                                  className="bg-muted/50 border-border"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email *</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="john@company.com"
                                  className="bg-muted/50 border-border"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="+91 XXXXX XXXXX"
                                  className="bg-muted/50 border-border"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="organization"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Organization</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Company Name"
                                  className="bg-muted/50 border-border"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="interest"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Area of Interest *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-muted/50 border-border">
                                  <SelectValue placeholder="Select your interest" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="investment">Investment Opportunity</SelectItem>
                                <SelectItem value="partnership">Strategic Partnership</SelectItem>
                                <SelectItem value="technical">Technical Collaboration</SelectItem>
                                <SelectItem value="government">Government / Policy</SelectItem>
                                <SelectItem value="media">Media / Press</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us about your interest in Aero-Purge..."
                                className="bg-muted/50 border-border min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90 glow-cyan"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                        <Send className="w-4 h-4 ml-2" />
                      </Button>
                    </form>
                  </Form>
                </GlassCard>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <GlassCard>
                <h3 className="font-display text-xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Email</div>
                      <a href="mailto:investors@aero-purge.com" className="text-primary hover:underline">
                        investors@aero-purge.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Phone</div>
                      <a href="tel:+911234567890" className="text-muted-foreground hover:text-primary">
                        +91 (123) 456-7890
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">Location</div>
                      <span className="text-muted-foreground">New Delhi, India</span>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard variant="neon">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">Investor Relations</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      For investment inquiries, NDA requests, and access to detailed financial projections,
                      please use the contact form or reach out directly.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Response time: 24-48 business hours
                    </p>
                  </div>
                </div>
              </GlassCard>

              <GlassCard>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-neon-amber/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-neon-amber" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">Request a Presentation</h3>
                    <p className="text-sm text-muted-foreground">
                      Interested in a detailed presentation for your team or board?
                      Our team is available for virtual or in-person briefings.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Key Personnel Section */}
          <div className="mb-12">
            <SectionHeader
              badge="Direct Access"
              title="Key Personnel"
              subtitle="Reach out directly to our leadership team for specific inquiries."
              className="mb-12"
            />
            <div className="grid md:grid-cols-3 gap-6">
              <GlassCard hover>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-display font-bold text-xl text-primary">JD</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">John Doe</h3>
                    <p className="text-sm text-primary">Head of Investor Relations</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Primary point of contact for institutional investors and funding rounds.
                </p>
                <a href="mailto:john.doe@aero-purge.com" className="text-sm text-primary hover:underline flex items-center gap-2">
                  <Mail className="w-4 h-4" /> john.doe@aero-purge.com
                </a>
              </GlassCard>

              <GlassCard hover>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                    <span className="font-display font-bold text-xl text-secondary">JS</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Jane Smith</h3>
                    <p className="text-sm text-secondary">Chief Technical Officer</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Overseeing all R&D, prototype validation, and engineering scalability.
                </p>
                <a href="mailto:jane.smith@aero-purge.com" className="text-sm text-secondary hover:underline flex items-center gap-2">
                  <Mail className="w-4 h-4" /> jane.smith@aero-purge.com
                </a>
              </GlassCard>

              <GlassCard hover>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-neon-amber/20 flex items-center justify-center" >
                    <span className="font-display font-bold text-xl text-neon-amber">RK</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Rajesh Kumar</h3>
                    <p className="text-sm text-neon-amber">Director of Government Relations</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Liaison for regulatory approvals, pilot programs, and public-private partnerships.
                </p>
                <a href="mailto:rajesh.kumar@aero-purge.com" className="text-sm text-neon-amber hover:underline flex items-center gap-2">
                  <Mail className="w-4 h-4" /> rajesh.kumar@aero-purge.com
                </a>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
