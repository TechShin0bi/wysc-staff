"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";
import Link from "next/link";

const LeaveRequestsCard = () => {
    return (
        <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
                <h4 className="card-title">Leave Requests</h4>
                <div className="dropdown">
                    <Link href="#" className="bg-white dropdown-toggle" data-bs-toggle="dropdown">
                        <i className="ti ti-calendar-due me-1" />
                        Today
                    </Link>
                    <ul className="dropdown-menu mt-2 p-3">
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">
                                This Week
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">
                                Last Week
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">
                                Last Week
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="card-body">
                <div className="card mb-2">
                    <div className="card-body p-3">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                            <div className="d-flex align-items-center overflow-hidden me-2">
                                <Link href="#" className="avatar avatar-lg flex-shrink-0 me-2">
                                    <ImageWithBasePath src="/assets/img/profiles/avatar-14.jpg" alt="student" />
                                </Link>
                                <div className="overflow-hidden">
                                    <h6 className="mb-1 text-truncate">
                                        <Link href="#">James</Link>
                                        <span className="badge badge-soft-danger ms-1">Emergency</span>
                                    </h6>
                                    <p className="text-truncate">Physics Teacher</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <Link href="#" className="avatar avatar-xs p-0 btn btn-success me-1">
                                    <i className="ti ti-checks" />
                                </Link>
                                <Link href="#" className="avatar avatar-xs p-0 btn btn-danger">
                                    <i className="ti ti-x" />
                                </Link>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between border-top pt-3">
                            <p className="mb-0">
                                Leave : <span className="fw-semibold">12 -13 May</span>
                            </p>
                            <p>
                                Apply on : <span className="fw-semibold">12 May</span>
                            </p>
                        </div>
                    </div>
                </div>
                <div className="card mb-0">
                    <div className="card-body p-3">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                            <div className="d-flex align-items-center overflow-hidden me-2">
                                <Link href="#" className="avatar avatar-lg flex-shrink-0 me-2">
                                    <ImageWithBasePath src="/assets/img/profiles/avatar-19.jpg" alt="student" />
                                </Link>
                                <div className="overflow-hidden">
                                    <h6 className="mb-1 text-truncate ">
                                        <Link href="#">Ramien</Link>
                                        <span className="badge badge-soft-warning ms-1">Casual</span>
                                    </h6>
                                    <p className="text-truncate">Accountant</p>
                                </div>
                            </div>
                            <div className="d-flex align-items-center">
                                <Link href="#" className="avatar avatar-xs p-0 btn btn-success me-1">
                                    <i className="ti ti-checks" />
                                </Link>
                                <Link href="#" className="avatar avatar-xs p-0 btn btn-danger">
                                    <i className="ti ti-x" />
                                </Link>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between border-top pt-3">
                            <p className="mb-0">
                                Leave : <span className="fw-semibold">12 -13 May</span>
                            </p>
                            <p>
                                Apply on : <span className="fw-semibold">11 May</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeaveRequestsCard;
