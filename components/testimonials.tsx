'use client';

import { Star, Quote, Users } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    title: 'CEO, Tech Solutions Inc',
    content:
      'CA Naresh Patel & Company has been instrumental in streamlining our financial operations. Their expertise in tax planning has saved us significantly. Highly recommended!',
    rating: 5,
    company: 'Technology',
  },
  {
    name: 'Priya Patel',
    title: 'Founder, E-Commerce Ventures',
    content:
      'Exceptional service and attention to detail. The team understood our startup needs perfectly and provided solutions that actually worked for our business model.',
    rating: 5,
    company: 'E-Commerce',
  },
  {
    name: 'Amit Singh',
    title: 'Managing Director, Manufacturing Co.',
    content:
      'We have been working with CA Naresh Patel & Company for over 5 years. Their audit and compliance services are impeccable. True professionals!',
    rating: 5,
    company: 'Manufacturing',
  },
  {
    name: 'Sneha Desai',
    title: 'Director, Healthcare Services',
    content:
      'The financial advisory services provided have helped us make informed decisions about our expansion. Truly valuable partners in our growth journey.',
    rating: 5,
    company: 'Healthcare',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real feedback from real clients who have benefited from our services and expertise.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-xl p-8 hover:shadow-lg transition-all duration-300 relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-4 right-4 w-8 h-8 text-accent/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author Info */}
              <div className="border-t border-border pt-4">
                <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                <p className="text-sm text-muted-foreground">
                  {testimonial.title}
                </p>
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold mt-3">
                  {testimonial.company}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of satisfied clients who trust us with their accounting needs
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center p-6 bg-background border border-border rounded-xl hover:shadow-lg transition-all">
              <div className="inline-flex w-12 h-12 rounded-lg bg-primary/10 items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">500+</div>
              <p className="text-sm text-muted-foreground">Active Clients</p>
            </div>
            <div className="text-center p-6 bg-background border border-border rounded-xl hover:shadow-lg transition-all">
              <div className="inline-flex w-12 h-12 rounded-lg bg-accent/10 items-center justify-center mb-4">
                <Star className="w-6 h-6 text-accent fill-accent" />
              </div>
              <div className="text-3xl font-bold text-primary">4.9/5</div>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div className="text-center p-6 bg-background border border-border rounded-xl hover:shadow-lg transition-all">
              <div className="inline-flex w-12 h-12 rounded-lg bg-primary/10 items-center justify-center mb-4">
                <Quote className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">98%</div>
              <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
