
"use client";

import { useState } from "react";
import {
  Share2,
  Copy,
  Check,
  MessageCircle,
  X,
  Smartphone,
  
} from "lucide-react";
import { siInstagram } from "simple-icons";
interface ShareEventButtonProps {
  title?: string;
}

export default function ShareEventButton({
  title = "Check out this event!",
}: ShareEventButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "";

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);

      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this event link:", shareUrl);
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: "Check out this event!",
          url: shareUrl,
        });
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Sharing failed:", error);
        }
      }
    } else {
      copyLink();
    }
  };

  const socialLinks = [
    {
      name: "Facebook",
      icon: "f",
      color: "bg-blue-600",
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: "WhatsApp",
      icon: <MessageCircle size={20} />,
      color: "bg-green-500",
      url: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      name: "X (Twitter)",
      icon: "𝕏",
      color: "bg-black",
      url: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      name: "Telegram",
      icon: "➤",
      color: "bg-sky-500",
      url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    },
  ];

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="
          inline-flex items-center gap-2 rounded-2xl
          border border-white/30 bg-white/10
          px-8 py-4 font-semibold text-white
          backdrop-blur transition hover:bg-white/20
        "
      >
        <Share2 size={18} />
        Share Event
      </button>

      {isOpen && (
        <>
          {/* Outside click */}
          <button
            type="button"
            aria-label="Close share menu"
            className="fixed inset-0 z-40 cursor-default"
            onClick={() => setIsOpen(false)}
          />

          {/* Share popup */}
          <div
            className="
              absolute bottom-full left-1/2 z-50 mb-4
              w-[300px] -translate-x-1/2
              rounded-3xl border border-slate-200
              bg-white p-5 text-slate-900 shadow-2xl
              sm:left-0 sm:translate-x-0
            "
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">
                  Share this event
                </h3>
                <p className="text-xs text-slate-500">
                  Invite others to participate
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Social platforms */}
            <div className="grid grid-cols-4 gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex flex-col items-center gap-2"
                >
                  <span
                    className={`
                      flex h-12 w-12 items-center
                      justify-center rounded-full
                      text-xl font-bold text-white
                      ${social.color}
                    `}
                  >
                    {social.icon}
                  </span>

                  <span className="text-[11px] font-medium">
                    {social.name}
                  </span>
                </a>
              ))}
            </div>

            {/* Instagram */}
            <button
              type="button"
              onClick={async () => {
                await copyLink();
                window.open(
                  "https://www.instagram.com/",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
              className="
                mt-5 flex w-full items-center gap-3
                rounded-xl border border-slate-200
                p-3 text-left transition hover:bg-slate-50
              "
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white">
                <svg
  role="img"
  aria-label="Instagram"
  viewBox="0 0 24 24"
  className="h-5 w-5 fill-current"
>
  <path d={siInstagram.path} />
</svg>
              </span>

              <span className="flex-1">
                <span className="block text-sm font-semibold">
                  Instagram
                </span>
                <span className="text-xs text-slate-500">
                  Copy link and open Instagram
                </span>
              </span>
            </button>

            {/* Copy link */}
            <button
              type="button"
              onClick={copyLink}
              className="
                mt-3 flex w-full items-center
                justify-between rounded-xl
                bg-slate-100 p-3 transition
                hover:bg-slate-200
              "
            >
              <span className="flex items-center gap-2 text-sm font-semibold">
                {copied ? (
                  <Check size={18} className="text-green-600" />
                ) : (
                  <Copy size={18} />
                )}
                {copied ? "Link copied!" : "Copy event link"}
              </span>

              <span className="text-xs text-slate-500">
                {copied ? "Done" : "Copy"}
              </span>
            </button>

            {/* Native share */}
            {typeof navigator !== "undefined" &&
              typeof navigator.share === "function" && (
                <button
                  type="button"
                  onClick={nativeShare}
                  className="
                    mt-3 flex w-full items-center
                    justify-center gap-2 rounded-xl
                    bg-[#155E4B] p-3 text-sm
                    font-semibold text-white
                    transition hover:bg-[#114638]
                  "
                >
                  <Smartphone size={17} />
                  More sharing options
                </button>
              )}
          </div>
        </>
      )}
    </div>
  );
}
