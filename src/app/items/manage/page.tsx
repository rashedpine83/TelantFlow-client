"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { eventsAPI } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { FiEdit, FiTrash2, FiEye, FiPlus, FiCalendar } from "react-icons/fi";
import toast from "react-hot-toast";

function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold mb-2">Confirm Delete</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Are you sure you want to delete "{title}"? This action cannot be
          undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-border hover:bg-muted transition-all text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white transition-all text-sm font-medium"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ManageEventsPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isAuthenticated, user } = useAuthStore();
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    id: string;
    title: string;
  }>({ open: false, id: "", title: "" });

  if (
    !isAuthenticated ||
    (user?.role !== "creator" && user?.role !== "admin")
  ) {
    router.push("/login");
    return null;
  }

  const { data, isLoading } = useQuery({
    queryKey: ["manage-events"],
    queryFn: () => eventsAPI.getAll({ limit: "100" }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => eventsAPI.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["manage-events"] });
      toast.success("Event deleted");
    },
    onError: () => toast.error("Delete failed"),
  });

  const events = data?.data?.events || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Manage Events</h1>
          <p className="text-muted-foreground mt-1">
            View, edit and delete your events
          </p>
        </div>
        <Link
          href="/items/add"
          className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all flex items-center gap-2"
        >
          <FiPlus size={16} /> Add Event
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-20 bg-card border border-border rounded-2xl animate-pulse"
            />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 bg-card border border-border rounded-2xl">
          <FiCalendar
            className="mx-auto text-muted-foreground mb-4"
            size={48}
          />
          <h3 className="text-xl font-semibold mb-2">No events yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first event to get started
          </p>
          <Link
            href="/items/add"
            className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all inline-flex items-center gap-2"
          >
            <FiPlus size={16} /> Create Event
          </Link>
        </div>
      ) : (
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left px-6 py-4 text-sm font-medium">
                    Event
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium">
                    Category
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium">
                    Price
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium">
                    Date
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium">
                    Status
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {events.map((event: any) => (
                  <tr
                    key={event._id}
                    className="border-b border-border last:border-0 hover:bg-muted/30 transition-all"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                          {event.images?.[0] ? (
                            <img
                              src={event.images[0]}
                              alt=""
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                              <FiCalendar size={16} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{event.title}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {event.shortDescription}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{event.category}</td>
                    <td className="px-6 py-4 text-sm font-medium">
                      ${event.price || "Free"}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {new Date(event.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`text-xs px-2 py-1 rounded-full font-medium ${
                          event.status === "upcoming"
                            ? "bg-secondary/10 text-secondary"
                            : event.status === "ongoing"
                              ? "bg-primary/10 text-primary"
                              : event.status === "completed"
                                ? "bg-muted text-muted-foreground"
                                : "bg-accent/10 text-accent"
                        }`}
                      >
                        {event.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/events/${event._id}`}
                          className="p-2 rounded-lg hover:bg-muted transition-all text-muted-foreground hover:text-foreground"
                        >
                          <FiEye size={16} />
                        </Link>
                        <button
                          onClick={() =>
                            setDeleteModal({
                              open: true,
                              id: event._id,
                              title: event.title,
                            })
                          }
                          className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-muted-foreground hover:text-red-500"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmModal
        open={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, id: "", title: "" })}
        onConfirm={() => deleteMutation.mutate(deleteModal.id)}
        title={deleteModal.title}
      />
    </div>
  );
}
