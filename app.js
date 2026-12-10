import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Music, Upload, Heart, Share2, Disc } from 'lucide-react';

function EcallyApp() {
  const [videos, setVideos] = useState([
    {
      id: 1,
      artist: 'DJ Vintage 2016',
      track: 'Summer Vibes (Original Mix)',
      url: 'https://w3schools.com',
      likes: 42,
      liked: false
    }
  ]);
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [fileUrl, setFileUrl] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileUrl(URL.createObjectURL(file));
    }
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!fileUrl || !title) return;

    const newPost = {
      id: Date.now(),
      artist: artist || 'Utente Ecally',
      track: title,
      url: fileUrl,
      likes: 1,
      liked: false
    };

    setVideos([newPost, ...videos]);
    setTitle('');
    setArtist('');
    setFileUrl('');
  };

  const toggleLike = (id) => {
    setVideos(videos.map(v => {
      if (v.id === id) {
        return {
          ...v,
          liked: !v.liked,
          likes: v.liked ? v.likes - 1 : v.likes + 1
        };
      }
      return v;
    }));
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-zinc-900 border-x border-zinc-800 pb-10">
      {/* Header stile 2016 */}
      <header className="sticky top-0 z-10 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 p-4 shadow-lg flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Disc className="text-white animate-spin" style={{ animationDuration: '6s' }} />
          <h1 className="text-xl font-extrabold tracking-wide text-white">Ecally</h1>
        </div>
        <span className="text-xs bg-black/30 px-2 py-1 rounded-full font-medium">2016 Edition</span>
      </header>

      {/* Box caricamento */}
      <div className="p-4">
        <form onSubmit={handlePublish} className="p-4 bg-zinc-800/80 rounded-2xl border border-zinc-700/50 space-y-3 shadow-md">
          <h2 className="text-sm font-bold text-purple-300 flex items-center gap-1.5">
            <Music size={16} /> Condividi un video musicale
          </h2>
          <input
            type="text"
            placeholder="Il tuo nome artista"
            value={artist}
            onChange={(e) => setArtist(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-sm focus:outline-none focus:border-purple-500"
          />
          <input
            type="text"
            placeholder="Titolo della traccia"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2.5 rounded-xl bg-zinc-950 border border-zinc-700 text-sm focus:outline-none focus:border-purple-500"
            required
          />
          <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-purple-500/50 rounded-xl cursor-pointer hover:bg-purple-500/10 text-sm transition">
            <Upload size={18} className="text-purple-400" />
            <span className="font-medium text-zinc-200">
              {fileUrl ? 'Video pronto! ✓' : 'Scegli video dal telefono'}
            </span>
            <input type="file" accept="video/*" onChange={handleFileChange} className="hidden" required />
          </label>
          <button
            type="submit"
            className="w-full py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 rounded-xl font-bold text-sm shadow-md transition"
          >
            Pubblica su Ecally
          </button>
        </form>
      </div>

      {/* Feed */}
      <div className="px-4 space-y-5">
        {videos.map((video) => (
          <div key={video.id} className="bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 shadow-lg">
            <div className="p-3 flex items-center gap-2.5 border-b border-zinc-900">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center font-bold text-xs">
                {video.artist[0].toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">{video.artist}</p>
                <p className="text-xs text-purple-400">{video.track}</p>
              </div>
            </div>
            
            <video src={video.url} controls playsInline className="w-full aspect-[4/5] object-cover bg-black" />
            
            <div className="p-3 flex justify-between items-center bg-zinc-900/50">
              <button 
                onClick={() => toggleLike(video.id)}
                className={`flex items-center gap-1.5 text-sm font-medium transition ${video.liked ? 'text-pink-500' : 'text-zinc-400 hover:text-pink-400'}`}
              >
                <Heart size={20} fill={video.liked ? 'currentColor' : 'none'} />
                <span>{video.likes}</span>
              </button>
              <button className="text-zinc-400 hover:text-white transition">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<EcallyApp />);
