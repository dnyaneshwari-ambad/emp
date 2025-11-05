export default function VideoFeed() {
  const videos = [
    {
      title: "Relaxing Nature Scenery",
      thumbnail: "https://placehold.co/300x180?text=Video+1",
      channel: "Nature Sounds",
    },
    {
      title: "Tech Explained: AI Revolution",
      thumbnail: "https://placehold.co/300x180?text=Video+2",
      channel: "Tech Guru",
    },
    {
      title: "Cooking Delicious Pasta",
      thumbnail: "https://placehold.co/300x180?text=Video+3",
      channel: "Chef Time",
    },
  ];

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-gray-50">
      {videos.map((v, i) => (
        <div key={i} className="bg-white rounded-xl shadow hover:shadow-lg transition p-2">
          <img src={v.thumbnail} alt={v.title} className="rounded-xl" />
          <h3 className="font-semibold mt-2">{v.title}</h3>
          <p className="text-gray-500 text-sm">{v.channel}</p>
        </div>
      ))}
    </div>
  );
}
