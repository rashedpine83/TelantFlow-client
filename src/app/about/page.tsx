"use client";

import { FiZap, FiShield, FiTrendingUp, FiHeart } from "react-icons/fi";

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">About TelantFlow</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We're on a mission to revolutionize how events are discovered,
          created, and experienced through the power of AI.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Founded in 2024, TelantFlow emerged from a simple idea: events
            should be easy to discover and effortless to manage. We combined
            cutting-edge AI technology with a passion for bringing people
            together.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Today, we serve thousands of creators and attendees worldwide,
            helping them connect through unforgettable experiences.
          </p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-8 aspect-square flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              2024
            </div>
            <p className="text-muted-foreground mt-2">Founded with a vision</p>
          </div>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-center mb-8">Our Values</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {[
          {
            icon: FiZap,
            title: "Innovation",
            desc: "Pushing boundaries with AI to create smarter experiences",
          },
          {
            icon: FiShield,
            title: "Trust",
            desc: "Secure platform you can rely on for all your event needs",
          },
          {
            icon: FiTrendingUp,
            title: "Growth",
            desc: "Helping creators and attendees grow together",
          },
          {
            icon: FiHeart,
            title: "Community",
            desc: "Building meaningful connections through events",
          },
        ].map((v) => (
          <div
            key={v.title}
            className="p-6 rounded-2xl bg-card border border-border text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <v.icon className="text-primary" size={24} />
            </div>
            <h3 className="font-semibold mb-2">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Join Our Community</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-6">
          Be part of the fastest growing event platform. Whether you're a
          creator looking to showcase your events or an attendee seeking amazing
          experiences, TelantFlow is your platform.
        </p>
        <div className="flex items-center justify-center gap-4 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">5K+</div>
            <div className="text-muted-foreground">Active Users</div>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-secondary">250+</div>
            <div className="text-muted-foreground">Events Hosted</div>
          </div>
          <div className="w-px h-12 bg-border" />
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">120+</div>
            <div className="text-muted-foreground">Creators</div>
          </div>
        </div>
      </div>
    </div>
  );
}
