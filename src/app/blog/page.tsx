"use client";

import { FiCalendar, FiClock, FiArrowRight } from "react-icons/fi";
import Link from "next/link";

const blogPosts = [
  {
    title: "How AI is Transforming Event Management",
    excerpt:
      "Discover how artificial intelligence is revolutionizing the way we plan, organize, and experience events.",
    date: "2024-03-15",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=250&fit=crop",
    category: "Technology",
  },
  {
    title: "Top 10 Event Planning Tips for 2024",
    excerpt:
      "Expert tips and tricks to make your next event unforgettable. From budgeting to marketing, we cover it all.",
    date: "2024-03-10",
    readTime: "8 min",
    image:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=250&fit=crop",
    category: "Planning",
  },
  {
    title: "The Rise of Hybrid Events",
    excerpt:
      "Why hybrid events are becoming the new normal and how to make the most of both virtual and in-person experiences.",
    date: "2024-03-05",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=250&fit=crop",
    category: "Trends",
  },
  {
    title: "Sustainable Event Practices",
    excerpt:
      "Learn how to organize eco-friendly events that minimize environmental impact while maximizing attendee experience.",
    date: "2024-02-28",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop",
    category: "Sustainability",
  },
  {
    title: "Maximizing Event ROI with Data Analytics",
    excerpt:
      "Use data-driven insights to optimize your event strategy and deliver better results for stakeholders.",
    date: "2024-02-20",
    readTime: "7 min",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    category: "Analytics",
  },
  {
    title: "Building Community Through Events",
    excerpt:
      "Strategies for creating meaningful connections and fostering long-term community engagement through events.",
    date: "2024-02-15",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=250&fit=crop",
    category: "Community",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Blog</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Insights, tips, and stories from the TelantFlow team about events,
          technology, and community building.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <div
            key={post.title}
            className="group rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/30 transition-all hover:shadow-lg"
          >
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <FiCalendar size={12} />
                  {post.date}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <FiClock size={12} />
                  {post.readTime}
                </span>
              </div>
              <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {post.excerpt}
              </p>
              <Link
                href="#"
                className="text-sm text-primary hover:text-primary/80 font-medium flex items-center gap-1"
              >
                Read More <FiArrowRight size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
