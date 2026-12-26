import { useState } from "react";
import { BsPlayFill } from "react-icons/bs";
import Picture from "./Picture.jsx";

export default function Video() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-900 shadow-md">
      {playing ? (
        <iframe
          className="h-full w-full"
          src="https://www.youtube-nocookie.com/embed/gh5RzbKwY5c?autoplay=1"
          title="Introduction video by Munir Uddin Mahbub"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label="Play the introduction video" className="h-full w-full">
          <Picture src="/images/video-poster.webp" alt="" className="h-full w-full object-cover" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 sm:h-16 sm:w-16 place-items-center rounded-full bg-primary text-4xl text-white">
              <BsPlayFill aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
