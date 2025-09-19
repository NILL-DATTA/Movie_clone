"use client";

import { useGetTrendingQuery } from "../features/media/mediaApi";
import MediaCard from "../components/MediaCard";

export default function Home() {
  const { data, isLoading } = useGetTrendingQuery();

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-2xl mb-4">Trending Shows</h2>
      <div className="grid grid-cols-4 gap-4">
        {data?.slice(0, 12).map((show: any) => (
          <MediaCard key={show.id} show={show} />
        ))}
      </div>
    </div>
  );
}
