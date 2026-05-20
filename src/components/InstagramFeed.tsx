import { INSTAGRAM_POSTS } from "../data";
import { Instagram, Eye, Heart, MessageCircle, Play } from "lucide-react";

export default function InstagramFeed() {
  return (
    <section
      id="instagram"
      className="py-24 bg-white text-stone-900 border-b border-stone-200/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Instagram className="w-8 h-8 text-amber-700 mx-auto mb-3" />
          <span className="text-[11px] tracking-[0.25em] text-stone-500 uppercase font-mono block">
            @_browlashstudio_
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-[#1c1615] mt-2">
            Instagram <span className="italic">Inspiration</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400/40 mx-auto mt-4 mb-5" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Follow our daily clips, lash care routines, and fresh client
            transformations. DM us or map directly to book!
          </p>
        </div>

        {/* Gallery grid of IG posts */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/_browlashstudio_/"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded-2xl overflow-hidden block bg-stone-100 border border-stone-200/35 shadow-sm"
            >
              <img
                src={post.image}
                alt="BLS Instagram aesthetic feed grid post"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.98]"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-all duration-300">
                {post.type === "reels" && (
                  <div className="absolute top-3 right-3 p-1.5 rounded-full bg-white/20 backdrop-blur-md">
                    <Play className="w-3 h-3 text-white fill-white" />
                  </div>
                )}

                <div className="flex items-center gap-4 text-xs font-mono font-medium">
                  <span className="flex items-center gap-1.5 hover:text-red-400">
                    <Heart className="w-4 h-4 fill-current text-white group-hover:text-red-400" />{" "}
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1.5 hover:text-amber-200">
                    <MessageCircle className="w-4 h-4 fill-none" />{" "}
                    {post.comments}
                  </span>
                </div>

                <span className="text-[9px] uppercase tracking-widest text-[#faeae4] font-sans mt-3 font-semibold">
                  {post.type === "reels" ? "Watch Reel" : "View Post"}
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 text-center">
          <a
            href="https://www.instagram.com/_browlashstudio_/"
            target="_blank"
            rel="noopener noreferrer"
            referrerPolicy="no-referrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stone-200 hover:border-stone-400 hover:bg-stone-50 font-sans text-xs uppercase tracking-widest text-stone-700 transition"
          >
            <Instagram className="w-4 h-4 text-stone-800" />
            Follow for Client Selfies
          </a>
        </div>
      </div>
    </section>
  );
}
