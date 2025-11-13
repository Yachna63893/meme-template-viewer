import { useEffect, useState } from "react";

export default function App() {
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Fetch meme data
  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setMemes(data.data.memes))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">

      <div className="max-w-6xl mx-auto p-6">

        {/* DARK MODE ICON BUTTON - TOP RIGHT */}
        <div className="flex justify-end">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="
              p-3 rounded-full shadow 
              bg-white dark:bg-gray-800 
              border dark:border-gray-700 
              hover:shadow-lg transition
            "
          >
            {darkMode ? (
              // Sun Icon (Light Mode)
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-yellow-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05L5.636 5.636m12.728 0l-1.414 1.414M7.05 16.95l-1.414 1.414M12 8a4 4 0 100 8 4 4 0 000-8z"
                />
              </svg>
            ) : (
              // Moon Icon (Dark Mode)
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-800 dark:text-gray-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 0111.293 3.293a7 7 0 108.061 12.061z"
                />
              </svg>
            )}
          </button>
        </div>

        {/* CENTERED TITLE */}
        <h1 className="text-center text-4xl font-extrabold 
          bg-gradient-to-r from-blue-500 to-purple-600 
          bg-clip-text text-transparent drop-shadow mb-8">
          Meme Template Viewer
        </h1>

        {/* SEARCH BAR */}
        <div className="flex justify-center mb-8">
          <div className="relative w-full md:w-1/2">
            <input
              type="text"
              placeholder="Search memes..."
              className="
                w-full p-3 pl-10 rounded-xl shadow-sm 
                bg-white dark:bg-gray-800 
                text-gray-800 dark:text-gray-200 
                border border-gray-300 dark:border-gray-700 
                placeholder-gray-500 dark:placeholder-gray-400 
                focus:ring-2 focus:ring-blue-400 outline-none
              "
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {/* Search Icon */}
            <svg
              className="w-5 absolute left-3 top-3 text-gray-500 dark:text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* MEME GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {memes
            .filter((meme) =>
              meme.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((meme) => (
              <div
                key={meme.id}
                className="
                  bg-white dark:bg-gray-800 
                  rounded-xl shadow p-4 
                  hover:shadow-xl hover:-translate-y-1 
                  transition-all duration-300
                "
              >
                <img
                  src={meme.url}
                  alt={meme.name}
                  className="w-full h-64 object-cover rounded-lg shadow-md"
                />
                <p className="mt-3 font-semibold text-gray-800 dark:text-gray-200 text-lg tracking-wide truncate">
                  {meme.name}
                </p>
              </div>
            ))}
        </div>

      </div>
    </div>
  );
}
