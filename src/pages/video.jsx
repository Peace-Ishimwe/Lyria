import React from 'react';

const Video = () => {
  // Extract video ID from the URL: https://www.youtube.com/watch?v=KzHgoJvwnLw&pp=0gcJCbIJAYcqIYzv
  const videoId = 'KzHgoJvwnLw';
  const videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`;

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Video Gallery
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 100 }, (_, index) => index).map((index) => (
            <div 
              key={index} 
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src={videoUrl}
                  title={`Video ${index + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-2">
                  Video {index + 1}
                </h3>
                <p className="text-gray-400 text-xs">
                  Auto-playing video with responsive design
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Video;