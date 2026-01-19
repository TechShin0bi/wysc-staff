"use client";
import routes from "@/routes";
import Link from "next/link";

const LinksSection = () => {
    return (
        <div className="row">
            {/* Links */}
            <div className="col-xl-3 col-md-6 d-flex">
                <Link href={routes.studentAttendance} className="card bg-warning-transparent border border-5 border-white animate-card flex-fill">
                    <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <span className="avatar avatar-lg bg-warning rounded flex-shrink-0 me-2">
                                    <i className="ti ti-calendar-share fs-24" />
                                </span>
                                <div className="overflow-hidden">
                                    <h6 className="fw-semibold text-default">View Attendance</h6>
                                </div>
                            </div>
                            <span className="btn btn-white warning-btn-hover avatar avatar-sm p-0 flex-shrink-0 rounded-circle">
                                <i className="ti ti-chevron-right fs-14" />
                            </span>
                        </div>
                    </div>
                </Link>
            </div>
            {/* /Links */}
            {/* Links */}
            <div className="col-xl-3 col-md-6 d-flex">
                <Link href={routes.events} className="card bg-success-transparent border border-5 border-white animate-card flex-fill ">
                    <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <span className="avatar avatar-lg bg-success rounded flex-shrink-0 me-2">
                                    <i className="ti ti-speakerphone fs-24" />
                                </span>
                                <div className="overflow-hidden">
                                    <h6 className="fw-semibold text-default">New Events</h6>
                                </div>
                            </div>
                            <span className="btn btn-white success-btn-hover avatar avatar-sm p-0 flex-shrink-0 rounded-circle">
                                <i className="ti ti-chevron-right fs-14" />
                            </span>
                        </div>
                    </div>
                </Link>
            </div>
            {/* /Links */}
            {/* Links */}
            <div className="col-xl-3 col-md-6 d-flex">
                <Link href="#" className="card bg-danger-transparent border border-5 border-white animate-card flex-fill">
                    <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <span className="avatar avatar-lg bg-danger rounded flex-shrink-0 me-2">
                                    <i className="ti ti-sphere fs-24" />
                                </span>
                                <div className="overflow-hidden">
                                    <h6 className="fw-semibold text-default">Membership Plans</h6>
                                </div>
                            </div>
                            <span className="btn btn-white avatar avatar-sm p-0 flex-shrink-0 rounded-circle danger-btn-hover">
                                <i className="ti ti-chevron-right fs-14" />
                            </span>
                        </div>
                    </div>
                </Link>
            </div>
            {/* /Links */}
            {/* Links */}
            <div className="col-xl-3 col-md-6 d-flex">
                <Link href={routes.studentAttendance} className="card bg-secondary-transparent border border-5 border-white animate-card flex-fill">
                    <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center">
                                <span className="avatar avatar-lg bg-secondary rounded flex-shrink-0 me-2">
                                    <i className="ti ti-moneybag fs-24" />
                                </span>
                                <div className="overflow-hidden">
                                    <h6 className="fw-semibold text-default">Finance &amp; Accounts</h6>
                                </div>
                            </div>
                            <span className="btn btn-white secondary-btn-hover avatar avatar-sm p-0 flex-shrink-0 rounded-circle">
                                <i className="ti ti-chevron-right fs-14" />
                            </span>
                        </div>
                    </div>
                </Link>
            </div>
            {/* /Links */}
        </div>
    );
};

export default LinksSection;
