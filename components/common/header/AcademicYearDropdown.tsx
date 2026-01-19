"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function AcademicYearDropdown() {
  const t = useTranslations('Header');
  return (
    <div className="dropdown me-2">
      <Link
        href="#"
        className="btn btn-outline-light fw-normal bg-white d-flex align-items-center p-2"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <i className="ti ti-calendar-due me-1" />
        {t('academicYear')} : 2024 / 2025
      </Link>
      <div className="dropdown-menu dropdown-menu-right">
        <Link href="#" className="dropdown-item d-flex align-items-center">
          {t('academicYear')} : 2023 / 2024
        </Link>
        <Link href="#" className="dropdown-item d-flex align-items-center">
          {t('academicYear')} : 2022 / 2023
        </Link>
        <Link href="#" className="dropdown-item d-flex align-items-center">
          {t('academicYear')} : 2021 / 2022
        </Link>
      </div>
    </div>
  );
}
