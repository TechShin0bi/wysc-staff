"use client";
import Link from "next/link";

export default function StatsButton() {
  return (
    <div className="pe-1">
      <Link href="#" className="btn btn-outline-light bg-white btn-icon me-1">
        <i className="ti ti-chart-bar" />
      </Link>
    </div>
  );
}
