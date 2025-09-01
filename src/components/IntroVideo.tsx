interface IntroVideoProps {
    youtubeUrl?: string;
  }
  
  function getYouTubeEmbedUrl(url?: string): string {
    if (!url) return "https://www.youtube.com/embed/dQw4w9WgXcQ";
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    return match?.[1] ? `https://www.youtube.com/embed/${match[1]}` : "https://www.youtube.com/embed/dQw4w9WgXcQ";
  }
  
  export default function IntroVideo({ youtubeUrl }: IntroVideoProps) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Intro Video</h2>
        <div className="aspect-w-16 aspect-h-9">
          <iframe
            className="w-full h-64 rounded-lg"
            src={getYouTubeEmbedUrl(youtubeUrl)}
            title="YouTube video"
            frameBorder="0"
            allowFullScreen
          />
        </div>
      </div>
    );
  }
  