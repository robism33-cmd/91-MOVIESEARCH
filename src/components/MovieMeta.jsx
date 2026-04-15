import { Calendar, Film, Star } from "lucide-react";

export default function MovieMeta({ movie }) {
  return (
    <div className="d-flex flex-wrap gap-3 mb-3 text-secondary-emphasis">
      <span className="d-inline-flex align-items-center gap-2">
        <Calendar size={18} /> {movie.Year}
      </span>
      <span className="d-inline-flex align-items-center gap-2">
        <Star size={18} /> {movie.imdbRating}
      </span>
      <span className="d-inline-flex align-items-center gap-2">
        <Film size={18} /> {movie.Genre}
      </span>
    </div>
  );
}
