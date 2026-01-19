"use client";
import Link from "next/link";
import Image from "next/image";
import routes from "@/routes";

export default function LogoCluster({
  onMouseEnter,
  onMouseLeave,
  onToggleMiniSidebar
}: {
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onToggleMiniSidebar: () => void;
}) {
  return (
    <div
      className="header-left active"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <Link href={routes.adminDashboard} className="logo logo-normal">
        <Image width={120} height={120} src="/assets/img/logo.svg" alt="Logo" />
      </Link>
      <Link href={routes.adminDashboard} className="logo-small">
        <Image width={120} height={120} src="/assets/img/logo-small.svg" alt="Logo" />
      </Link>
      <Link href={routes.adminDashboard} className="dark-logo">
        <Image width={120} height={120} src="/assets/img/logo-dark.svg" alt="Logo" />
      </Link>
      <Link id="toggle_btn" href="#" onClick={onToggleMiniSidebar}>
        <i className="ti ti-menu-deep" />
      </Link>
    </div>
  );
}
