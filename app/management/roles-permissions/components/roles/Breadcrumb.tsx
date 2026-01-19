import Link from "next/link";
import routes from "@/routes";
import { useTranslations } from "next-intl";

const Breadcrumb = () => {
  const t = useTranslations()
  return (
    <ol className="breadcrumb mb-0">
      <li className="breadcrumb-item">
        <Link href={routes.adminDashboard}>{t('Common.dashboard')}</Link>
      </li>
      <li className="breadcrumb-item">
        <Link href="#">{t('Breadcrumb.userManagement')}</Link>
      </li>
      <li className="breadcrumb-item active" aria-current="page">
        {t('Breadcrumb.role and Permissions')}
      </li>
    </ol>
  );
}

export default Breadcrumb;
