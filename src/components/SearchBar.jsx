import { useState } from "react";

import { cities } from "../data/cities";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const filteredCities = cities.filter((item) =>
    item.toLowerCase().includes(city.toLowerCase()),
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city);

    setCity("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3"
    autoComplete="off">
      <div className="relative w-full cursor-pointer">
        <input
          type="text"
          placeholder="Search city..."
          aria-label="Search city Weather..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="
            w-full
            rounded-xl
            border-none
            p-4
            text-lg
            font-medium
            outline-none
            bg-white/80
            backdrop-blur-md
            placeholder:text-gray-500
            focus:ring-4
          focus:ring-white/30
            transition-all
            duration-300
          "
        />

        {city && filteredCities.length > 0 && (
          <div
            role="listbox"
           className="
            absolute
            top-full
            left-0
            mt-2
            w-full
            bg-white
            text-black
            rounded-xl
            shadow-lg
            overflow-hidden
            max-h-60
            overflow-y-auto
            z-10
          ">
            {filteredCities.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => {
                  onSearch(item);
                  setCity("");
                }}
                className="
                w-full
                text-left
                p-3
                cursor-pointer
                hover:bg-gray-100
                transition-colors
                "
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        placeholder="Search city Weather..."
        aria-label="Search Weather"
        className="
        w-full
        sm:w-auto
        bg-white/15
        text-white
        font-semibold
        px-6
        py-3
        rounded-xl
        backdrop-blur-md
        hover:bg-white/30
        hover:shadow-lg
        hover:-translate-y-0.5
        active:scale-95
        transition-all
        duration-300
        cursor-pointer
        focus:outline-none
        focus:ring-4
      focus:ring-white/40
      ">
        Search
      </button>
    </form>
  );
};

export default SearchBar;
