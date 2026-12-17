const cloudinary = "https://res.cloudinary.com/vo36v8bu/video/upload";

export function StoryVideo() {
  return (
    <div className="absolute right-0 bottom-0 aspect-[6/5] w-[53%] overflow-hidden bg-sise-black outline-6 outline-sise-cream md:outline-8">
      {/* The source has black bars above and below the footage. */}
      <video
        className="h-full w-full scale-[1.31] object-cover"
        aria-label="A close-up of fabric being stitched at a sewing machine"
        src={`${cloudinary}/Video_Project_8.mp4`}
        poster={`${cloudinary}/so_0,w_720/Video_Project_8.jpg`}
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  );
}
