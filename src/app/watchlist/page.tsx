"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store/store";
import { removeFromWatchlist } from "../../features/watchlist/watchlistSlice";

export default function Watchlist() {
  const { items } = useSelector((state: RootState) => state.watchlist);
  const dispatch = useDispatch();

  return (
    <div>
      <h2 className="text-2xl mb-4">My Watchlist</h2>
      <div className="grid grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className="bg-gray-700 p-3 rounded-lg">
            <img src={item.image} alt={item.title} />
            <h3 className="mt-2">{item.title}</h3>
            <button
              onClick={() => dispatch(removeFromWatchlist(item.id))}
              className="mt-2 bg-red-600 px-3 py-1 rounded"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
