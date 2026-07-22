"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { eventsAPI, aiAPI, uploadAPI } from "@/lib/api";
import toast from "react-hot-toast";
import { FiPlus, FiZap, FiUpload } from "react-icons/fi";

export default function AddEventPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    shortDescription: "",
    fullDescription: "",
    price: "0",
    date: "",
    location: "",
    category: "",
    capacity: "100",
    images: [] as string[],
  });

  if (
    !isAuthenticated ||
    (user?.role !== "creator" && user?.role !== "admin")
  ) {
    router.push("/login");
    return null;
  }

  const handleImageUpload = async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = async (e: any) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async (evt) => {
        try {
          toast.loading("Uploading...");
          const base64 = (evt.target?.result as string).split(",")[1];
          const res = await uploadAPI.uploadImage({ image: base64 });
          toast.dismiss();
          toast.success("Image uploaded!");
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, res.data.url],
          }));
        } catch {
          toast.dismiss();
          toast.error("Upload failed");
        }
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const generateWithAI = async () => {
    if (!form.title) {
      toast.error("Enter a title first");
      return;
    }
    setAiLoading(true);
    try {
      const res = await aiAPI.generateContent({
        title: form.title,
        category: form.category || "General",
        keywords: form.shortDescription,
        length: "medium",
      });
      setForm((prev) => ({ ...prev, fullDescription: res.data.content }));
      toast.success("AI content generated!");
    } catch {
      toast.error("AI generation failed");
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.title ||
      !form.shortDescription ||
      !form.date ||
      !form.location ||
      !form.category
    ) {
      toast.error("Fill all required fields");
      return;
    }
    setLoading(true);
    try {
      await eventsAPI.create({
        ...form,
        price: parseFloat(form.price),
        capacity: parseInt(form.capacity),
      });
      toast.success("Event created!");
      router.push("/items/manage");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Create New Event</h1>
      <p className="text-muted-foreground mb-8">
        Fill in the details below to create your event.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-card border border-border rounded-2xl p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="text-sm font-medium mb-1.5 block">Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Event Title"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-sm font-medium mb-1.5 block">
              Short Description *
            </label>
            <textarea
              value={form.shortDescription}
              onChange={(e) =>
                setForm({ ...form, shortDescription: e.target.value })
              }
              rows={2}
              placeholder="Brief description..."
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all resize-none"
            />
          </div>
          <div className="sm:col-span-2">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium">Full Description</label>
              <button
                type="button"
                onClick={generateWithAI}
                disabled={aiLoading}
                className="text-xs flex items-center gap-1 px-3 py-1 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-all"
              >
                <FiZap size={12} />{" "}
                {aiLoading ? "Generating..." : "Generate with AI"}
              </button>
            </div>
            <textarea
              value={form.fullDescription}
              onChange={(e) =>
                setForm({ ...form, fullDescription: e.target.value })
              }
              rows={5}
              placeholder="Detailed description..."
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all resize-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">
              Price ($) *
            </label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              min="0"
              step="0.01"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Capacity</label>
            <input
              type="number"
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: e.target.value })}
              min="1"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Date *</label>
            <input
              type="datetime-local"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">
              Category *
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all"
            >
              <option value="">Select category</option>
              {[
                "Music & Concerts",
                "Tech & Innovation",
                "Arts & Culture",
                "Sports & Fitness",
                "Business & Networking",
                "Food & Drink",
                "Education & Workshops",
                "Entertainment",
              ].map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">
              Location *
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="City, Venue"
              className="w-full px-4 py-2.5 rounded-xl bg-background border border-border focus:border-primary focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label className="text-sm font-medium mb-1.5 block">
            Event Images
          </label>
          <button
            type="button"
            onClick={handleImageUpload}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-muted/80 transition-all text-sm"
          >
            <FiUpload size={16} /> Upload Image
          </button>
          {form.images.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {form.images.map((img, i) => (
                <div
                  key={i}
                  className="relative w-20 h-20 rounded-xl overflow-hidden border border-border"
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        images: form.images.filter((_, idx) => idx !== i),
                      })
                    }
                    className="absolute top-0.5 right-0.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <FiPlus size={18} /> {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </div>
  );
}
