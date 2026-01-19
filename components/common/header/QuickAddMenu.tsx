"use client";
import Link from "next/link";
import routes from "@/routes";
import { useTranslations } from "next-intl";

export default function QuickAddMenu() {
  const t = useTranslations('Header');
  return (
    <div className="pe-1">
      <div className="dropdown">
        <Link href="#" className="btn btn-outline-light bg-white btn-icon me-1" data-bs-toggle="dropdown" aria-expanded="false">
          <i className="ti ti-square-rounded-plus" />
        </Link>
        <div className="dropdown-menu dropdown-menu-right border shadow-sm dropdown-md">
          <div className="p-3 border-bottom">
            <h5>{t('addNew')}</h5>
          </div>
          <div className="p-3 pb-0">
            <div className="row gx-2">
              <div className="col-6">
                <Link href={routes.addStudent} className="d-block bg-primary-transparent ronded p-2 text-center mb-3 class-hover">
                  <div className="avatar avatar-lg mb-2">
                    <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-primary rounded-circle">
                      <i className="ti ti-school" />
                    </span>
                  </div>
                  <p className="text-dark">{t('students')}</p>
                </Link>
              </div>
              <div className="col-6">
                <Link href={routes.addTeacher} className="d-block bg-success-transparent ronded p-2 text-center mb-3 class-hover">
                  <div className="avatar avatar-lg mb-2">
                    <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-success rounded-circle">
                      <i className="ti ti-users" />
                    </span>
                  </div>
                  <p className="text-dark">{t('teachers')}</p>
                </Link>
              </div>
              <div className="col-6">
                <Link href={routes.addStaff} className="d-block bg-warning-transparent ronded p-2 text-center mb-3 class-hover">
                  <div className="avatar avatar-lg rounded-circle mb-2">
                    <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-warning rounded-circle">
                      <i className="ti ti-users-group" />
                    </span>
                  </div>
                  <p className="text-dark">{t('staffs')}</p>
                </Link>
              </div>
              <div className="col-6">
                <Link href={routes.addInvoice} className="d-block bg-info-transparent ronded p-2 text-center mb-3 class-hover">
                  <div className="avatar avatar-lg mb-2">
                    <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-info rounded-circle">
                      <i className="ti ti-license" />
                    </span>
                  </div>
                  <p className="text-dark">{t('invoice')}</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
