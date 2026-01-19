"use client";
import Link from "next/link";
import routes from "@/routes";

export default function ChatButton() {
  return (
    <div className="pe-1">
      <Link href={routes.chat} className="btn btn-outline-light bg-white btn-icon position-relative me-1">
        <i className="ti ti-brand-hipchat" />
        <span className="chat-status-dot" />
      </Link>
    </div>
  );
}
