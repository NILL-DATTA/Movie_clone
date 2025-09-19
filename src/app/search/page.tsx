"use client";

import { useState } from "react";
import { useSearchMediaQuery } from "../../features/media/mediaApi";
import MediaCard from "../../components/MediaCard";

export default function Search() {
  const [query, setQuery] = useState("");
  const { data, isLoading } = useSearchMediaQuery(query, { skip: !query });

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <h2 className="text-3xl font-bold mb-6 text-center">Search Shows</h2>

      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-3 rounded-lg bg-white text-black w-1/2 shadow-md focus:outline-none focus:ring-2 focus:ring-red-600"
        />
      </div>

      {/* Loading State */}
      {isLoading && (
        <p className="text-center text-gray-400 animate-pulse">Loading...</p>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {data?.map((res: any) => (
          <div
            key={res.show.id}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-md hover:scale-105 transform transition duration-200"
          >
            <MediaCard show={res.show} />
          </div>
        ))}
      </div>

      {/* No Results */}
      {query && !isLoading && data?.length === 0 && (
        <p className="text-center text-gray-400 mt-6">No results found.</p>
      )}
    </div>
  );
}
