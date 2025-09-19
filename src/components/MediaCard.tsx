"use client";

import { useDispatch } from "react-redux";
import { addToWatchlist } from "../features/watchlist/watchlistSlice";

export default function MediaCard({ show }: { show: any }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-gray-700 p-3 rounded-lg">
      <img src={show.image?.medium} alt={show.name} className="rounded-md" />
      <h3 className="text-lg font-semibold mt-2">{show.name}</h3>
      <button
        className="mt-2 bg-red-600 px-3 py-1 rounded"
        onClick={() =>
          dispatch(
            addToWatchlist({
              id: show.id,
              title: show.name,
              image: show.image?.medium,
            })
          )
        }
      >
        + Watchlist
      </button>
    </div>
  );
}
