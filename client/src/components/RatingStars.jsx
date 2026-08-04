import { Star } from "lucide-react";

export default function RatingStars({
  value = 0,
  count,
  interactive = false,
  onChange,
  size = 17,
}) {
  const rounded = Math.round(value);

  return (
    <div
      className={`rating-stars ${interactive ? "is-interactive" : ""}`}
      aria-label={`${value || 0} գնահատական՝ 5-ից`}
    >
      <div className="stars-row">
        {[1, 2, 3, 4, 5].map((star) =>
          interactive ? (
            <button
              key={star}
              type="button"
              className={star <= rounded ? "filled" : ""}
              onClick={() => onChange?.(star)}
              aria-label={`Գնահատել ${star}`}
            >
              <Star size={size} />
            </button>
          ) : (
            <Star
              key={star}
              size={size}
              className={star <= rounded ? "filled" : ""}
              aria-hidden="true"
            />
          ),
        )}
      </div>
      {typeof count === "number" && (
        <span>
          {value ? Number(value).toFixed(1) : "Նոր"} ({count})
        </span>
      )}
    </div>
  );
}
