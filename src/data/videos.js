// Mock data. Replace videoUrl with your hosted videos or streaming endpoint later.
const sampleUrl = "https://samplelib.com/lib/preview/mp4/sample-5s.mp4";

const videos = Array.from({ length: 16 }).map((_, i) => {
  const id = String(i + 1);
  return {
    id,
    title: `Relaxing Nature Scenes — Sample Video ${id}`,
    channel: `Nature Channel ${((i % 5) + 1)}`,
    views: `${(i + 2) * 12}K views`,
    uploaded: `${i + 1} days ago`,
    duration: `${Math.floor(Math.random() * 10) + 2}:0${i % 6}`,
    thumbnail: `https://picsum.photos/seed/yt${id}/640/360`,
    videoUrl: sampleUrl,
    avatar: `https://i.pravatar.cc/48?img=${(i % 70) + 1}`,
    description:
      `This is a sample description for video ${id}. Use this area to summarize the video and include relevant keywords for search.`,
  };
});

export default videos;
