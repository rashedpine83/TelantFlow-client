"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { eventsAPI, bookingsAPI } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import {
  FiCalendar,
  FiMapPin,
  FiClock,
  FiUser,
  FiStar,
  FiArrowLeft,
  FiShoppingCart,
} from "react-icons/fi";
import toast from "react-hot-toast";

export default function EventDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [quantity, setQuantity] = useState(1);
  const [booking, setBooking] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["event", id],
    queryFn: () => eventsAPI.getById(id as string),
    enabled: !!id,
  });

  const event = data?.data;

  const handleBook = async () => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    setBooking(true);
    try {
      const res = await bookingsAPI.create({ eventId: id, quantity });
      if (res.data?.clientSecret) {
        toast.success("Booking initiated! Payment processing...");
        alert(
          `Payment Intent: ${res.data.clientSecret}\nThis is a test mode booking.`,
        );
        await bookingsAPI.confirm(res.data.booking._id);
        toast.success("Booking confirmed!");
        router.push("/dashboard/attendee");
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (isLoading)
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-64 bg-muted rounded-2xl" />
          <div className="h-8 bg-muted rounded w-2/3" />
          <div className="h-4 bg-muted rounded w-1/3" />
          <div className="h-20 bg-muted rounded" />
        </div>
      </div>
    );
  if (!event)
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Event not found</h2>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-all"
      >
        <FiArrowLeft size={16} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Image Gallery */}
          <div className="rounded-2xl overflow-hidden bg-muted aspect-[16/9] relative">
            {event.images?.[0] ? (
              <img
                src={event.images[0]}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <FiCalendar size={60} />
              </div>
            )}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm text-sm font-medium">
              {event.category}
            </div>
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/90 text-white text-sm font-medium">
              ${event.price || "Free"}
            </div>
          </div>

          {/* Event Info */}
          <h1 className="text-3xl font-bold">{event.title}</h1>

          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <FiCalendar size={16} className="text-primary" />
              {new Date(event.date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="flex items-center gap-2">
              <FiClock size={16} className="text-secondary" />
              {new Date(event.date).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
            <span className="flex items-center gap-2">
              <FiMapPin size={16} className="text-accent" />
              {event.location}
            </span>
            <span className="flex items-center gap-2">
              <FiUser size={16} className="text-primary" />
              Organized by {event.creator?.name || "Anonymous"}
            </span>
            {event.rating > 0 && (
              <span className="flex items-center gap-1 text-accent">
                <FiStar size={16} className="fill-current" />
                {event.rating} / 5
              </span>
            )}
          </div>

          <div className="border-t border-border pt-6">
            <h2 className="text-xl font-semibold mb-3">Description</h2>
            <p className="text-muted-foreground leading-relaxed">
              {event.fullDescription || event.shortDescription}
            </p>
          </div>

          {/* Reviews placeholder */}
          <div className="border-t border-border pt-6">
            <h2 className="text-xl font-semibold mb-4">Reviews & Ratings</h2>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">
                  {event.rating || "0.0"}
                </div>
                <div className="flex gap-1 mt-1">
                  {[...Array(5)].map((_, i) => (
                    <FiStar
                      key={i}
                      size={14}
                      className={
                        i < Math.round(event.rating || 0)
                          ? "text-accent fill-current"
                          : "text-muted-foreground"
                      }
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                No reviews yet. Be the first to review this event!
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar - Booking */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-card border border-border rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-semibold">Book This Event</h3>
            <div className="text-3xl font-bold text-primary">
              ${event.price || "Free"}
            </div>
            <p className="text-sm text-muted-foreground">per person</p>

            {event.price > 0 && (
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-xl bg-muted hover:bg-muted/80 transition-all text-lg font-medium"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-8 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-xl bg-muted hover:bg-muted/80 transition-all text-lg font-medium"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={handleBook}
              disabled={booking}
              className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <FiShoppingCart size={18} />
              {booking
                ? "Processing..."
                : isAuthenticated
                  ? "Book Now"
                  : "Sign In to Book"}
            </button>

            <div className="text-xs text-muted-foreground space-y-2">
              <p>✓ Secure payment via Stripe</p>
              <p>✓ Free cancellation up to 24 hours</p>
              <p>✓ Capacity: {event.capacity} people</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
