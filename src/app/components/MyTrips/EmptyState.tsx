import React from "react";
import { MapPin, Search } from "lucide-react";

interface EmptyStateProps {
  filter: string;
  searchQuery: string;
}

export function EmptyState({ filter, searchQuery }: EmptyStateProps) {
  const getMessage = () => {
    if (searchQuery) {
      return {
        title: "No trips found",
        description: `We couldn't find any trips matching "${searchQuery}". Try adjusting your search.`,
      };
    }

    switch (filter) {
      case "upcoming":
        return {
          title: "No upcoming trips",
          description:
            "You don't have any trips planned yet. Start exploring and plan your next adventure!",
        };

      case "ongoing":
        return {
          title: "No ongoing trips",
          description: "You don't have any trips in progress right now.",
        };

      case "past":
        return {
          title: "No completed trips",
          description:
            "You haven't completed any trips yet. Your travel history will appear here.",
        };

      case "drafts":
        return {
          title: "No draft trips",
          description: "You don't have any saved drafts yet.",
        };

      default: // "all"
        return {
          title: "No trips yet",
          description:
            "You haven't planned any trips yet. Start your journey today!",
        };
    }
  };

  const message = getMessage();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
      <div className="max-w-md mx-auto">
        {/* Icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-slate-100 rounded-full flex items-center justify-center">
          {searchQuery ? (
            <Search className="w-10 h-10 text-slate-400" />
          ) : (
            <MapPin className="w-10 h-10 text-slate-400" />
          )}
        </div>

        {/* Message */}
        <h3 className="text-2xl text-slate-900 mb-3">{message.title}</h3>
        <p className="text-slate-600 mb-8">{message.description}</p>

        {/* CTA Button */}
        {!searchQuery && (
          <a href="#create-new-trips" className="inline-flex items-center justify-center rounded-lg bg-[#173F4B] px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#168b8a]">
            Plan a New Trip
          </a>
        )}
      </div>
    </div>
  );
}
