import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="input-group input-group-lg shadow">
      <span className="input-group-text bg-white border-0">
        <Search size={20} />
      </span>

      <input
        type="text"
        className="form-control border-0"
        placeholder="Įveskite filmo pavadinimą..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      <button type="submit" className="btn btn-warning fw-semibold px-4">
        Search
      </button>
    </form>
  );
}
