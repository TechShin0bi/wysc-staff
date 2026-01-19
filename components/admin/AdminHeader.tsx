"use client";
import routes from "@/routes";
import Link from "next/link";

const AdminHeader = () => {
    return (
        <div className="d-md-flex d-block align-items-center justify-content-between mb-3">
            <div className="my-auto mb-2">
                <h3 className="page-title mb-1">Admin Dashboard</h3>
                <nav>
                    <ol className="breadcrumb mb-0">
                        <li className="breadcrumb-item">
                            <Link href={routes.adminDashboard}>Dashboard</Link>
                        </li>
                        <li className="breadcrumb-item active" aria-current="page">
                            Admin Dashboard
                        </li>
                    </ol>
                </nav>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
                <div className="mb-2">
                    <Link href={routes.addStudent} className="btn btn-primary d-flex align-items-center me-3">
                        <i className="ti ti-square-rounded-plus me-2" />
                        Add New Student
                    </Link>
                </div>
                <div className="mb-2">
                    <Link href={routes.collectFees} className="btn btn-light d-flex align-items-center">
                        Fees Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AdminHeader;
