"use client";
import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations, } from "next-intl";
import { localeCookies } from "@/utils/const ";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LanguageDropdown() {
  const t = useTranslations('Header');
  const router = useRouter()
  const locale = useLocale()
  const [appLocal, setAppLocal] = useState(locale)
  const changeLanguage = (locale: string) => {
    // Set the locale cookie for future requests
    Cookies.set(localeCookies, locale);
    setAppLocal(locale)
  }

  useEffect(() => {
    router.refresh()
  }, [appLocal])

  return (
    <div className="pe-1 ms-1">
      <div className="dropdown">
        <Link
          href="#"
          className="btn btn-outline-light bg-white btn-icon d-flex align-items-center me-1 p-2"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <Image width={120} height={120} src={
            appLocal == "en" ? "/assets/img/flags/us.png" : "/assets/img/flags/fr.png"} alt="Language" className="img-fluid rounded-pill" />
        </Link>
        <div className="dropdown-menu dropdown-menu-right">
          <Link href="#"
            onClick={(e) => {
              e.preventDefault()
              changeLanguage("en")
            }}
            className={`dropdown-item ${appLocal == "en" ? "active" : ""} d-flex align-items-center`}>
            <Image className="me-2 rounded-pill" src="/assets/img/flags/us.png" alt="Img" height={22} width={22} />{" "}
            {t('language.english')}
          </Link>
          <Link href="#"
            onClick={(e) => {
              e.preventDefault()
              changeLanguage("fr")
            }}
            className={`dropdown-item ${appLocal == "fr" ? "active" : ""} d-flex align-items-center`}>
            <Image className="me-2 rounded-pill" src="/assets/img/flags/fr.png" alt="Img" height={22} width={22} />{" "}
            {t('language.french')}
          </Link>
          {/* <Link href="#" className="dropdown-item d-flex align-items-center">
            <Image className="me-2 rounded-pill" src="/assets/img/flags/es.png" alt="Img" height={22} width={22} />{" "}
            {t('language.spanish')}
          </Link> */}
          {/* <Link href="#" className="dropdown-item d-flex align-items-center">
            <Image className="me-2 rounded-pill" src="/assets/img/flags/de.png" alt="Img" height={22} width={22} />{" "}
            {t('language.german')}
          </Link> */}
        </div>
      </div>
    </div>
  );
}
