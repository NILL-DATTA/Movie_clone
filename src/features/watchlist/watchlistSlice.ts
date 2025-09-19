import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface WatchlistItem {
  id: string;
  title: string;
  image: string;
}

interface WatchlistState {
  items: WatchlistItem[];
}

// Load from localStorage
const loadFromStorage = (): WatchlistItem[] => {
  if (typeof window === "undefined") return [];
  try {
    const data = localStorage.getItem("watchlist");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

// Save to localStorage
const saveToStorage = (items: WatchlistItem[]) => {
  try {
    localStorage.setItem("watchlist", JSON.stringify(items));
  } catch {}
};

const initialState: WatchlistState = {
  items: loadFromStorage(),
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState,
  reducers: {
    addToWatchlist: (state, action: PayloadAction<WatchlistItem>) => {
      state.items.push(action.payload);
      saveToStorage(state.items);
    },
    removeFromWatchlist: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      saveToStorage(state.items);
    },
    clearWatchlist: (state) => {
      state.items = [];
      saveToStorage([]);
    },
  },
});

export const { addToWatchlist, removeFromWatchlist, clearWatchlist } =
  watchlistSlice.actions;
export default watchlistSlice.reducer;
