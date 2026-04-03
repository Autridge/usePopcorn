import { useState } from "react";
import DisplayControlBtn from "./components/DisplayControlBtn";
import tempMovieData from "./components/tempMovieData";
import tempWatchedData from "./components/tempWatchedData";

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState(tempMovieData);
  const [watched, setWatched] = useState(tempWatchedData);
  const [isOpen, setIsOpen] = useState(true);

  function handleClick() {
    setIsOpen((open) => !open);
  }

  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));

  return (
    // body: bg-[#212529], text-[#dee2e6], padding 2.4rem
    <div className="min-h-screen bg-[#212529] text-[#dee2e6] p-10 font-sans">
      {/* .nav-bar */}
      <nav className="grid grid-cols-3 items-center h-[7.2rem] px-[3.2rem] bg-[#6741d9] rounded-[0.9rem]">
        {/* .logo */}
        <div className="flex items-center gap-2">
          <span className="text-[3.2rem]" role="img">
            🍿
          </span>
          <h1 className="text-[2.4rem] font-semibold text-white">usePopcorn</h1>
        </div>

        {/* .search */}
        <input
          className="justify-self-center border-none py-[1.1rem] px-[1.6rem] text-[1.8rem] rounded-[0.7rem] w-[40rem] transition-all duration-300 text-[#dee2e6] bg-[#7950f2] placeholder-[#adb5bd] focus:outline-none focus:shadow-[0_2.4rem_2.4rem_rgba(0,0,0,0.1)] focus:-translate-y-0.5"
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        {/* .num-results */}
        <p className="justify-self-end text-[1.8rem]">
          Found <strong>{movies.length}</strong> results
        </p>
      </nav>

      {/* .main */}
      <main
        className="mt-[2.4rem] flex gap-[2.4rem] justify-center"
        style={{ height: "calc(100vh - 7.2rem - 3 * 2.4rem)" }}
      >
        {/* .box (left) */}
        <div className="w-[42rem] max-w-[42rem] bg-[#2b3035] rounded-[0.9rem] overflow-y-auto relative">
          {/* .btn-toggle */}
          <DisplayControlBtn handleClick={handleClick} />
          {isOpen && (
            // .list
            <ul className="list-none py-[0.8rem] overflow-y-auto">
              {movies?.map((movie) => (
                // .list li
                <li
                  key={movie.imdbID}
                  className="relative grid grid-cols-[4rem_1fr] grid-rows-[auto_auto] gap-x-[2.4rem] text-[1.6rem] items-center py-[1.6rem] px-[3.2rem] border-b border-[#343a40]"
                >
                  {/* .list img */}
                  <img
                    className="w-full row-span-2"
                    src={movie.Poster}
                    alt={`${movie.Title} poster`}
                  />
                  {/* .list h3 */}
                  <h3 className="text-[1.8rem]">{movie.Title}</h3>
                  {/* .list div */}
                  <div className="flex items-center gap-[2.4rem]">
                    {/* .list p */}
                    <p className="flex items-center gap-[0.8rem]">
                      <span>🗓</span>
                      <span>{movie.Year}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* .box (right) */}
        <div className="w-[42rem] max-w-[42rem] bg-[#2b3035] rounded-[0.9rem] overflow-y-auto relative">
          {/* .btn-toggle */}
          <DisplayControlBtn handleClick={handleClick} />
          {isOpen && (
            <>
              {/* .summary */}
              <div className="px-[3.2rem] pt-[2.2rem] pb-[1.8rem] rounded-[0.9rem] bg-[#343a40] shadow-[0_1.2rem_2.4rem_rgba(0,0,0,0.2)]">
                <h2 className="uppercase text-[1.6rem] mb-[0.6rem]">
                  Movies you watched
                </h2>
                <div className="flex items-center gap-[2.4rem] text-[1.6rem] font-semibold">
                  <p className="flex items-center gap-[0.8rem]">
                    <span>#️⃣</span>
                    <span>{watched.length} movies</span>
                  </p>
                  <p className="flex items-center gap-[0.8rem]">
                    <span>⭐️</span>
                    <span>{avgImdbRating}</span>
                  </p>
                  <p className="flex items-center gap-[0.8rem]">
                    <span>🌟</span>
                    <span>{avgUserRating}</span>
                  </p>
                  <p className="flex items-center gap-[0.8rem]">
                    <span>⏳</span>
                    <span>{avgRuntime} min</span>
                  </p>
                </div>
              </div>

              {/* .list */}
              <ul className="list-none py-[0.8rem] overflow-y-auto">
                {watched.map((movie) => (
                  // .list li
                  <li
                    key={movie.imdbID}
                    className="relative grid grid-cols-[4rem_1fr] grid-rows-[auto_auto] gap-x-[2.4rem] text-[1.6rem] items-center py-[1.6rem] px-[3.2rem] border-b border-[#343a40]"
                  >
                    {/* .list img */}
                    <img
                      className="w-full row-span-2"
                      src={movie.Poster}
                      alt={`${movie.Title} poster`}
                    />
                    {/* .list h3 */}
                    <h3 className="text-[1.8rem]">{movie.Title}</h3>
                    {/* .list div */}
                    <div className="flex items-center gap-[2.4rem]">
                      <p className="flex items-center gap-[0.8rem]">
                        <span>⭐️</span>
                        <span>{movie.imdbRating}</span>
                      </p>
                      <p className="flex items-center gap-[0.8rem]">
                        <span>🌟</span>
                        <span>{movie.userRating}</span>
                      </p>
                      <p className="flex items-center gap-[0.8rem]">
                        <span>⏳</span>
                        <span>{movie.runtime} min</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
