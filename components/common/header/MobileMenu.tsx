"use client";
import Link from "next/link";
import routes from "@/routes";
import { useTranslations } from "next-intl";
import { useAuth } from "@/contexts/AuthContext";

export default function MobileMenu() {
  const t = useTranslations('Header');
  const { logoutUser } = useAuth();
  return (
    <div className="dropdown mobile-user-menu">
      <Link href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
        <i className="fa fa-ellipsis-v" />
      </Link>
      <div className="dropdown-menu dropdown-menu-end">
        <Link className="dropdown-item" href={routes.profile}>
          {t('myProfile')}
        </Link>
        <Link className="dropdown-item" href={routes.profilesettings}>
          {t('settings')}
        </Link>
        <Link onClick={logoutUser} className="dropdown-item" href="#">
          {t('logout')}
        </Link>
      </div>
    </div>
  );
}
