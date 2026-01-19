"use client";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function SearchBar() {
  const t = useTranslations('Header');
  return (
    <div className="nav-item nav-search-inputs me-auto">
      <div className="top-nav-search">
        <Link href="#" className="responsive-search">
          <i className="fa fa-search" />
        </Link>
        <form action="#" className="dropdown">
          <div className="searchinputs" id="dropdownMenuClickable">
            <input type="text" placeholder={t('search')} />
            <div className="search-addon">
              <button type="submit">
                <i className="ti ti-command" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
