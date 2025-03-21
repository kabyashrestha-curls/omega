interface YouTubeSectionProps {
  youtubeLink: string;
}

const YouTubeSection: React.FC<YouTubeSectionProps> = ({ youtubeLink }) => {
  // Extract video ID from YouTube URL
  const videoId = youtubeLink.split('v=')[1]?.split('&')[0];
  
  if (!videoId) {
    return <p className="text-red-500">Invalid YouTube URL</p>;
  }

  return (
    <div className="mb-5 px-7 bg-stone-200">
      <h2 className="text-xl font-bold text-slate-700">Video</h2>
      <div className="w-full h-[2px] bg-stone-300 mt-1 mb-4"></div> {/* Thin horizontal bar */}
      
      <div className="relative">
        {/* Lazy loading iframe with a facade */}
        <iframe
          width="100%"
          height="315"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default YouTubeSection;
