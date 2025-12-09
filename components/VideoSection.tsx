import React, { useState } from 'react';
import { VideoContenido } from '../types';
import { Play } from 'lucide-react';

interface VideoSectionProps {
  content: VideoContenido;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ content }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Helper to extract clean embed URL if needed
  const getEmbedUrl = (url: string) => {
    // Basic handler for youtube standard links. Real app would be more robust.
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
       // Assume provided URL is already embed-friendly or we trust the input from Supabase
       return url.includes('embed') ? url : url; 
    }
    return url;
  };

  return (
    <section className="w-full bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative w-full aspect-video rounded-sm overflow-hidden shadow-2xl bg-zamac-black group">
          
          {!isPlaying && (
             <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors cursor-pointer" onClick={() => setIsPlaying(true)}>
               <div className="relative">
                 <div className="absolute inset-0 bg-zamac-gold rounded-full opacity-0 group-hover:opacity-100 animate-ping"></div>
                 <div className="relative bg-white/10 backdrop-blur-sm border border-white/30 p-6 rounded-full transition-transform transform group-hover:scale-110">
                    <Play className="w-8 h-8 text-white fill-current" />
                 </div>
               </div>
               <img 
                 src={content.poster_url} 
                 alt="Video Poster" 
                 className="absolute inset-0 w-full h-full object-cover -z-10"
               />
             </div>
          )}

          {isPlaying && (
            content.video_url ? (
              <video 
                src={content.video_url} 
                controls 
                autoPlay 
                className="w-full h-full object-cover"
              />
            ) : (
              <iframe
                src={`${getEmbedUrl(content.video_embed || '')}?autoplay=1&modestbranding=1&rel=0&controls=0`}
                className="w-full h-full"
                title="Product Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )
          )}
        </div>
      </div>
    </section>
  );
};