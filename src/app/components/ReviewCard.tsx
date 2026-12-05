import { MoreVertical } from "lucide-react";

type ReviewCardProps = {
  name: string;
  date: string;
  rating: number;
  review: string;
};

export default function ReviewCard({
  name,
  date,
  rating,
  review,
}: ReviewCardProps) {
  return (
    <div className=" border border-gray-200 p-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          {/* Avatar */}
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
            👤
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-gray-900">{name}</h4>
              <span className="text-xs font-medium text-green-500">
                Verified User
              </span>
            </div>
            <p className="text-xs text-gray-500">{date}</p>
          </div>
        </div>

        <MoreVertical className="h-5 w-5 text-gray-400" />
      </div>

      {/* Rating */}
      <div className="mt-3 flex gap-1 text-yellow-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>{i < rating ? "★" : "☆"}</span>
        ))}
      </div>

      {/* Review Text */}
      <p className="mt-3 text-sm text-gray-600 leading-relaxed">{review}</p>
    </div>
  );
}
