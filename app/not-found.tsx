import Image from "next/image";
import { useTranslations } from 'next-intl';
import Link from "next/link";
import routes from "@/routes";

export default function Error404() {
  const t = useTranslations('NotFound');
  
  return (
    <div>
      <div className="row justify-content-center">
        <div className="col-xxl-6 col-xl-7 col-md-6">
          <div className="d-flex flex-column justify-content-between vh-100">
            <div className="text-center p-4">
              <Image
                src="/assets/img/logo.svg"
                alt="logo"
                className="img-fluid"
                width={150}
                height={50}
              />
            </div>
            <div className="d-flex flex-column justify-content-center align-items-center mb-4">
              <div className="mb-4">
                <Image
                  src="/assets/img/authentication/error-404.svg"
                  className="error-img img-fluid"
                  alt="404 Error"
                  width={400}
                  height={300}
                />
              </div>
              <h3 className="h2 mb-3">{t('title')}</h3>
              <p className="text-center">{t('message')}</p>
              <Link
                href={routes.home}
                className="btn btn-primary d-flex align-items-center"
              >
                <i className="ti ti-arrow-left me-2" />
                {t('backButton')}
              </Link>
            </div>
            <div className="text-center p-4">
              <p>© 2024 - WYSC</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
