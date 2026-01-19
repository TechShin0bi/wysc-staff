"use client";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { setDataTheme } from "@/store/themeSettingSlice";

export default function ThemeToggle() {
  const dataTheme = useSelector((state: any) => state.themeSetting.dataTheme);
  const dispatch = useDispatch();
  const handleToggleClick = () => {
    if (dataTheme === "default_data_theme") {
      dispatch(setDataTheme("dark_data_theme"));
    } else {
      dispatch(setDataTheme("default_data_theme"));
    }
  };
  return (
    <div className="pe-1">
      <Link
        onClick={handleToggleClick}
        href="#"
        id="dark-mode-toggle"
        className="dark-mode-toggle activate btn btn-outline-light bg-white btn-icon me-1"
      >
        <i className={dataTheme === "default_data_theme" ? "ti ti-moon" : "ti ti-brightness-up"} />
      </Link>
    </div>
  );
}
