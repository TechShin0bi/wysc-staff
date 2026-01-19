"use client";
import { setExpandMenu, setMobileSidebar, toggleMiniSidebar } from "@/store/sidebarSlice";
import { setDataLayout } from "@/store/themeSettingSlice";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useTranslations } from "next-intl";
import LogoCluster from "./LogoCluster";
import SearchBar from "./SearchBar";
import AcademicYearDropdown from "./AcademicYearDropdown";
import LanguageDropdown from "./LanguageDropdown";
import QuickAddMenu from "./QuickAddMenu";
import ThemeToggle from "./ThemeToggle";
import NotificationsMenu from "./NotificationsMenu";
import ChatButton from "./ChatButton";
import StatsButton from "./StatsButton";
import FullscreenButton from "./FullscreenButton";
import UserMenu from "./UserMenu";
import MobileMenu from "./MobileMenu";

const Header = () => {
  const dispatch = useDispatch();
  // Intentionally unused here; translations live in subcomponents
  useTranslations('Header');
  const dataTheme = useSelector((state: any) => state.themeSetting.dataTheme);
  const dataLayout = useSelector((state: any) => state.themeSetting.dataLayout);
  

  const mobileSidebar = useSelector(
    (state: any) => state.sidebarSlice.mobileSidebar
  );

  const toggleMobileSidebar = () => {
    dispatch(setMobileSidebar(!mobileSidebar));
  };

  const onMouseEnter = () => {
    dispatch(setExpandMenu(true));
  };
  const onMouseLeave = () => {
    dispatch(setExpandMenu(false));
  };
  const handleToggleMiniSidebar = () => {
    if (dataLayout === "mini_layout") {
      dispatch(setDataLayout("default_layout"));
      localStorage.setItem("dataLayout", "default_layout");
    } else {
      dispatch(toggleMiniSidebar());
    }
  };

  const location = usePathname();
  

  return (
    <>
      {/* Header */}
      <div className="header">
        {/* Logo */}
        <LogoCluster onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onToggleMiniSidebar={handleToggleMiniSidebar} />
        {/* /Logo */}
        <Link
          id="mobile_btn"
          className="mobile_btn"
          href="#sidebar"
          onClick={toggleMobileSidebar}
        >
          <span className="bar-icon">
            <span />
            <span />
            <span />
          </span>
        </Link>
        <div className="header-user">
          <div className="nav user-menu">
            {/* Search */}
            <SearchBar />
            {/* /Search */}
            <div className="d-flex align-items-center">
              <AcademicYearDropdown />
              <LanguageDropdown />
              <QuickAddMenu />
              {!location.includes("layout-dark") && <ThemeToggle />}
              <NotificationsMenu />
              <ChatButton />
              <StatsButton />
              <FullscreenButton />
              <UserMenu />
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        <MobileMenu />
        {/* /Mobile Menu */}
      </div>
      {/* /Header */}
    </>
  );
};

export default Header;
