import React from "react";
import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <Link to={`/watch/${video.id}`} className="group">
      <div className="relative card overflow-hidden">
        <img src={video.thumbnail} alt={video.title} className="w-full h-44 object-cover" />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-1 rounded">{video.duration}</div>
      </div>

      <div className="flex gap-3 mt-3">
        <img src={video.avatar} alt="avatar" className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <h3 className="text-sm font-medium line-clamp-2">{video.title}</h3>
          <div className="text-xs text-gray-500">{video.channel} • {video.views} • {video.uploaded}</div>
        </div>
      </div>
    </Link>
  );
}
