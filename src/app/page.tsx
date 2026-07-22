"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCalendar,
  FiUsers,
  FiStar,
  FiTrendingUp,
  FiShield,
  FiZap,
  FiSearch,
} from "react-icons/fi";
import { eventsAPI } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

// Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

export default function HomePage() {
  const [stats, setStats] = useState({
    events: 0,
    users: 0,
    bookings: 0,
    creators: 0,
  });

  const { data: eventsData } = useQuery({
    queryKey: ["events-home"],
    queryFn: () => eventsAPI.getAll({ limit: "4", sort: "date_asc" }),
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({ events: 250, users: 5000, bookings: 15000, creators: 120 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const features = [
    {
      icon: FiZap,
      title: "AI-Powered Discovery",
      description:
        "Smart recommendations powered by advanced AI to find events you'll love.",
    },
    {
      icon: FiShield,
      title: "Secure Booking",
      description:
        "Safe and secure payment processing with Stripe integration.",
    },
    {
      icon: FiTrendingUp,
      title: "Real-Time Analytics",
      description:
        "Track event performance with detailed analytics and insights.",
    },
    {
      icon: FiCalendar,
      title: "Easy Management",
      description:
        "Create, manage, and promote your events with powerful tools.",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6">
              <FiZap size={14} />
              <span>AI-Powered Event Platform</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Discover & Create
              </span>
              <br />
              Amazing Events
            </h1>
            <p className="max-w-2xl mx-auto text-lg sm:text-xl text-muted-foreground mb-8">
              The AI-powered platform where creators showcase events and
              attendees discover unforgettable experiences.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/events"
                className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/30 flex items-center gap-2 group"
              >
                Explore Events
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/register"
                className="px-8 py-3.5 bg-card border border-border hover:border-primary/50 text-foreground rounded-xl font-medium transition-all hover:shadow-lg"
              >
                Get Started Free
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-3xl mx-auto"
          >
            {[
              {
                value: stats.events.toLocaleString(),
                label: "Events",
                icon: FiCalendar,
              },
              {
                value: stats.users.toLocaleString(),
                label: "Users",
                icon: FiUsers,
              },
              {
                value: stats.bookings.toLocaleString(),
                label: "Bookings",
                icon: FiStar,
              },
              {
                value: stats.creators.toLocaleString(),
                label: "Creators",
                icon: FiTrendingUp,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-4 rounded-xl bg-card/50 border border-border backdrop-blur-sm"
              >
                <stat.icon className="text-primary mb-2 mx-auto" size={20} />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Why Choose TelantFlow?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge AI technology with a seamless user
              experience to revolutionize event management.
            </p>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeIn}
                className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/5 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Explore by Category
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find your perfect event from our diverse categories.
            </p>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              {
                name: "Music & Concerts",
                color: "from-primary to-purple-600",
                count: "45+",
              },
              {
                name: "Tech & Innovation",
                color: "from-secondary to-teal-600",
                count: "38+",
              },
              {
                name: "Arts & Culture",
                color: "from-accent to-amber-600",
                count: "52+",
              },
              {
                name: "Sports & Fitness",
                color: "from-primary to-indigo-600",
                count: "27+",
              },
              {
                name: "Business & Networking",
                color: "from-secondary to-emerald-600",
                count: "33+",
              },
              {
                name: "Food & Drink",
                color: "from-accent to-orange-600",
                count: "41+",
              },
              {
                name: "Education & Workshops",
                color: "from-primary to-violet-600",
                count: "29+",
              },
              {
                name: "Entertainment",
                color: "from-secondary to-cyan-600",
                count: "36+",
              },
            ].map((cat) => (
              <motion.div key={cat.name} variants={fadeIn}>
                <Link
                  href={`/events?category=${cat.name}`}
                  className="block p-6 rounded-xl bg-gradient-to-br ${cat.color} text-white hover:scale-105 transition-transform"
                >
                  <h3 className="font-semibold">{cat.name}</h3>
                  <p className="text-sm text-white/70 mt-1">
                    {cat.count} events
                  </p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold">
                Upcoming Events
              </h2>
              <p className="text-muted-foreground mt-2">
                Don't miss out on these amazing experiences.
              </p>
            </div>
            <Link
              href="/events"
              className="hidden sm:flex items-center gap-2 text-primary hover:text-primary/80 font-medium"
            >
              View All <FiArrowRight />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(eventsData?.data?.events || []).length > 0
              ? eventsData?.data?.events.map((event: any) => (
                  <EventCard key={event._id} event={event} />
                ))
              : [...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-primary font-medium"
            >
              View All Events <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Our Users Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hear from creators and attendees who love TelantFlow.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Sarah Johnson",
                role: "Event Creator",
                text: "TelantFlow transformed how I manage events. The AI recommendations helped me reach the right audience!",
              },
              {
                name: "Mike Chen",
                role: "Attendee",
                text: "Finding events I love has never been easier. The smart matching is incredible.",
              },
              {
                name: "Emma Williams",
                role: "Creator",
                text: "The analytics and AI tools save me hours every week. Absolutely game-changing platform.",
              },
            ].map((t) => (
              <motion.div
                key={t.name}
                variants={fadeIn}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{t.text}</p>
                <div className="flex gap-1 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={14}
                      className="text-accent fill-current"
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-background to-secondary/10 border border-border p-8 md:p-12 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px]" />
            <div className="relative z-10 max-w-xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
              <p className="text-muted-foreground mb-6">
                Get notified about new events, exclusive deals, and platform
                updates.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:outline-none transition-all"
                />
                <button className="px-6 py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "How does TelantFlow work?",
                a: "TelantFlow connects event creators with attendees using AI-powered recommendations. Creators can list events, manage bookings, and gain insights while attendees discover personalized event recommendations.",
              },
              {
                q: "Is it free to join?",
                a: "Yes! Signing up as an attendee is completely free. Creators can start with a free plan and upgrade for advanced features.",
              },
              {
                q: "How do payments work?",
                a: "We use Stripe for secure payment processing. Attendees pay securely through our platform, and creators receive payouts automatically.",
              },
              {
                q: "Can I get a refund?",
                a: "Refund policies vary by event. Please check the specific event's refund policy before booking. Contact the event creator for any refund requests.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group p-4 rounded-xl bg-card border border-border open:border-primary/30 transition-all"
              >
                <summary className="font-medium cursor-pointer flex items-center justify-between">
                  {faq.q}
                  <span className="text-primary group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join thousands of creators and attendees on the most innovative
            event platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/30"
            >
              Create Account
            </Link>
            <Link
              href="/events"
              className="px-8 py-3.5 bg-card border border-border hover:border-primary/50 text-foreground rounded-xl font-medium transition-all"
            >
              Browse Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function EventCard({ event }: { event: any }) {
  return (
    <Link href={`/events/${event._id}`} className="group">
      <div className="rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/30 transition-all hover:shadow-lg hover:-translate-y-1 duration-300">
        <div className="aspect-[16/9] bg-muted relative overflow-hidden">
          {event.images?.[0] ? (
            <img
              src={event.images[0]}
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <FiCalendar size={40} />
            </div>
          )}
          <div className="absolute top-2 right-2 px-2 py-1 rounded-lg bg-background/80 backdrop-blur-sm text-xs font-medium">
            ${event.price || "Free"}
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
              {event.category}
            </span>
            <span className="text-xs text-muted-foreground">
              {new Date(event.date).toLocaleDateString()}
            </span>
          </div>
          <h3 className="font-semibold mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {event.shortDescription}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {event.location}
            </span>
            {event.rating > 0 && (
              <span className="flex items-center gap-1 text-xs text-accent">
                <FiStar size={12} className="fill-current" /> {event.rating}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-card border border-border overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-muted" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-muted rounded w-1/3" />
        <div className="h-5 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-1/2" />
      </div>
    </div>
  );
}
