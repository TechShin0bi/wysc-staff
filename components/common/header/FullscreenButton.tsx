"use client";
import Link from "next/link";
import { useState } from "react";

export default function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const toggleFullscreen = () => {
    if (!isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
        setIsFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        setIsFullscreen(false);
      }
    }
  };
  return (
    <div className="pe-1">
      <Link onClick={toggleFullscreen} href="#" className="btn btn-outline-light bg-white btn-icon me-1" id="btnFullscreen">
        <i className="ti ti-maximize" />
      </Link>
    </div>
  );
}
