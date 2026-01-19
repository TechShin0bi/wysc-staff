"use client";
import Link from "next/link";
import Image from "next/image";
import routes from "@/routes";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function NotificationsMenu() {
  const [visible, setVisible] = useState(false);
  const t = useTranslations('Header');
  return (
    <div className={`pe-1 ${visible ? "notification-item-show" : ""}`} id="notification_item">
      <Link
        onClick={() => setVisible(!visible)}
        href="#"
        className="btn btn-outline-light bg-white btn-icon position-relative me-1"
        id="notification_popup"
      >
        <i className="ti ti-bell" />
        <span className="notification-status-dot" />
      </Link>
      <div className="dropdown-menu dropdown-menu-end notification-dropdown p-4">
        <div className="d-flex align-items-center justify-content-between border-bottom p-0 pb-3 mb-3">
          <h4 className="notification-title">{t('notifications', {count: 2})}</h4>
          <div className="d-flex align-items-center">
            <Link href="#" className="text-primary fs-15 me-3 lh-1">
              {t('markAllAsRead')}
            </Link>
            <div className="dropdown">
              <Link href="#" className="bg-white dropdown-toggle" data-bs-toggle="dropdown">
                <i className="ti ti-calendar-due me-1" />
                {t('today')}
              </Link>
              <ul className="dropdown-menu mt-2 p-3">
                <li>
                  <Link href="#" className="dropdown-item rounded-1">
                    {t('thisWeek')}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="dropdown-item rounded-1">
                    {t('lastWeek')}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="dropdown-item rounded-1">
                    {t('lastWeek')}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="noti-content">
          <div className="d-flex flex-column">
            <div className="border-bottom mb-3 pb-3">
              <Link href={routes.activity}>
                <div className="d-flex">
                  <span className="avatar avatar-lg me-2 flex-shrink-0">
                    <Image width={120} height={120} src="/assets/img/profiles/avatar-27.jpg" alt="Profile" />
                  </span>
                  <div className="flex-grow-1">
                    <p className="mb-1">
                      <span className="text-dark fw-semibold">Shawn</span>{' '}performance in Math is below the threshold.
                    </p>
                    <span>Just Now</span>
                  </div>
                </div>
              </Link>
            </div>
            <div className="border-bottom mb-3 pb-3">
              <Link href={routes.activity} className="pb-0">
                <div className="d-flex">
                  <span className="avatar avatar-lg me-2 flex-shrink-0">
                    <Image width={120} height={120} src="/assets/img/profiles/avatar-23.jpg" alt="Profile" />
                  </span>
                  <div className="flex-grow-1">
                    <p className="mb-1">
                      <span className="text-dark fw-semibold">Sylvia</span>{" "}added appointment on 02:00 PM
                    </p>
                    <span>10 mins ago</span>
                    <div className="d-flex justify-content-start align-items-center mt-1">
                      <span className="btn btn-light btn-sm me-2">{t('deny')}</span>
                      <span className="btn btn-primary btn-sm">{t('approve')}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            <div className="border-bottom mb-3 pb-3">
              <Link href={routes.activity}>
                <div className="d-flex">
                  <span className="avatar avatar-lg me-2 flex-shrink-0">
                    <Image width={120} height={120} src="/assets/img/profiles/avatar-25.jpg" alt="Profile" />
                  </span>
                  <div className="flex-grow-1">
                    <p className="mb-1">
                      New student record <span className="text-dark fw-semibold"> George</span> is created by <span className="text-dark fw-semibold">Teressa</span>
                    </p>
                    <span>2 hrs ago</span>
                  </div>
                </div>
              </Link>
            </div>
            <div className="border-0 mb-3 pb-0">
              <Link href={routes.activity}>
                <div className="d-flex">
                  <span className="avatar avatar-lg me-2 flex-shrink-0">
                    <Image width={120} height={120} src="/assets/img/profiles/avatar-01.jpg" alt="Profile" />
                  </span>
                  <div className="flex-grow-1">
                    <p className="mb-1">A new teacher record for <span className="text-dark fw-semibold">Elisa</span></p>
                    <span>09:45 AM</span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div className="d-flex p-0">
          <Link href="#" className="btn btn-light w-100 me-2">{t('cancel')}</Link>
          <Link href={routes.activity} className="btn btn-primary w-100">{t('viewAll')}</Link>
        </div>
      </div>
    </div>
  );
}
