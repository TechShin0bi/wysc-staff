"use client";
import Link from "next/link";
import Image from "next/image";
import routes from "@/routes";
import { useTranslations } from "next-intl";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { Staff } from "@/types/school";

export default function UserMenu() {
  const t = useTranslations('Header');
  const [staff, setStaff] = useState<Staff | null>(null);
  const { logoutUser , user } = useAuth();
  console.log(user);
  useEffect(() => {
    if (user && user.staff) {
      setStaff(user.staff);
    }
  }, [user]);
  
  return (
    <div className="dropdown ms-1">
      <Link href="#" className="dropdown-toggle d-flex align-items-center" data-bs-toggle="dropdown">
        <span className="avatar avatar-md rounded">
          <Image width={120} height={120} src="/assets/img/profiles/avatar-27.jpg" alt="Img" className="img-fluid" />
        </span>
      </Link>
      <div className="dropdown-menu">
        <div className="d-block">
          <div className="d-flex align-items-center p-2">
            <span className="avatar avatar-md me-2 online avatar-rounded">
              <Image width={120} height={120} src="/assets/img/profiles/avatar-27.jpg" alt="img" />
            </span>
            <div>
              <h6>{staff?.full_name}</h6>
              <p className="text-primary mb-0">{staff?.role?.name}</p>
            </div>
          </div>
          <hr className="m-0" />
          <Link className="dropdown-item d-inline-flex align-items-center p-2" href={routes.profile}>
            <i className="ti ti-user-circle me-2" />
            {t('myProfile')}
          </Link>
          <Link className="dropdown-item d-inline-flex align-items-center p-2" href={routes.profilesettings}>
            <i className="ti ti-settings me-2" />
            {t('settings')}
          </Link>
          <hr className="m-0" />
          <Link onClick={logoutUser} className="dropdown-item d-inline-flex align-items-center p-2" href="#">
            <i className="ti ti-login me-2" />
            {t('logout')}
          </Link>
        </div>
      </div>
    </div>
  );
}
