import React from "react";
import { useParams, Link } from "react-router-dom";
import videos from "../data/videos";

export default function VideoPlayer() {
  const { id } = useParams();
  const video = videos.find((v) => v.id === id);

  if (!video) return <div className="p-6">Video not found</div>;

  const upNext = videos.filter((v) => v.id !== id).slice(0, 6);

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-6">
        <div>
          <div className="bg-black rounded-md overflow-hidden">
            <video src={video.videoUrl} controls autoPlay className="w-full max-h-[520px] object-cover" />
          </div>

          <h1 className="text-lg font-semibold mt-4">{video.title}</h1>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-3">
              <img src={video.avatar} className="w-12 h-12 rounded-full" alt={video.channel} />
              <div>
                <div className="font-medium">{video.channel}</div>
                <div className="text-xs text-gray-500">{video.views} • {video.uploaded}</div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded">Like</button>
              <button className="px-3 py-1 border rounded">Share</button>
            </div>
          </div>

          <div className="mt-4 p-3 border rounded bg-gray-50">
            <p className="text-sm text-gray-700">{video.description}</p>
          </div>
        </div>

        <aside>
          <h3 className="font-semibold mb-3">Up next</h3>
          <div className="space-y-3">
            {upNext.map((v) => (
              <Link key={v.id} to={`/watch/${v.id}`} className="flex gap-3 items-center hover:bg-gray-50 p-2 rounded">
                <img src={v.thumbnail} className="w-36 h-20 object-cover rounded" alt={v.title} />
                <div>
                  <div className="text-sm font-medium">{v.title}</div>
                  <div className="text-xs text-gray-500">{v.channel}</div>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
