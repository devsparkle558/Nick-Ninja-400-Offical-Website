import React from "react";

export default function Footer() {
  return (
    <footer className="py-12 px-6 md:px-16 lg:px-24 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-heading text-xl text-foreground">
            NINJA <span className="text-primary">NICK</span>
          </p>
          <p className="font-body text-xs text-muted-foreground mt-1">Ride Safe. Always.</p>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://www.tiktok.com/@ninjanick400"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
          >
            TikTok
          </a>
          <a
            href="https://www.youtube.com/@NinjaNick400"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
          >
            YouTube
          </a>
          <a
            href="https://www.instagram.com/ninjanick400/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
          >
            Instagram
          </a>
          <a
            href="https://ninja-nicks-merch.printify.me"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider"
          >
            Merch
          </a>
        </div>
        <p className="font-body text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Ninja Nick. All rights reserved.
        </p>
      </div>
    </footer>
  );
}