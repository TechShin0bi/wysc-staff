"use client";
import routes from "@/routes";
import Link from "next/link";

const NoticeBoardCard = () => {
    return (
        <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
                <h4 className="card-title">Notice Board</h4>
                <Link href={routes.noticeBoard} className="fw-medium">
                    View All
                </Link>
            </div>
            <div className="card-body">
                <div className="notice-widget">
                    <div className="d-sm-flex align-items-center justify-content-between mb-4">
                        <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                            <span className="bg-primary-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                                <i className="ti ti-books fs-16" />
                            </span>
                            <div className="overflow-hidden">
                                <h6 className="text-truncate mb-1">New Syllabus Instructions</h6>
                                <p>
                                    <i className="ti ti-calendar me-2" />
                                    Added on : 11 Mar 2024
                                </p>
                            </div>
                        </div>
                        <span className="badge bg-light text-dark">
                            <i className="ti " />
                            20 Days
                        </span>
                    </div>
                    <div className="d-sm-flex align-items-center justify-content-between mb-4">
                        <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                            <span className="bg-success-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                                <i className="ti ti-note fs-16" />
                            </span>
                            <div className="overflow-hidden">
                                <h6 className="text-truncate mb-1">World Environment Day Program.....!!!</h6>
                                <p>
                                    <i className="ti ti-calendar me-2" />
                                    Added on : 21 Apr 2024
                                </p>
                            </div>
                        </div>
                        <span className="badge bg-light text-dark">15 Days</span>
                    </div>
                    <div className="d-sm-flex align-items-center justify-content-between mb-4">
                        <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                            <span className="bg-danger-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                                <i className="ti ti-bell-check fs-16" />
                            </span>
                            <div className="overflow-hidden">
                                <h6 className="text-truncate mb-1">Exam Preparation Notification!</h6>
                                <p>
                                    <i className="ti ti-calendar me-2" />
                                    Added on : 13 Mar 2024
                                </p>
                            </div>
                        </div>
                        <span className="badge bg-light text-dark">12 Days</span>
                    </div>
                    <div className="d-sm-flex align-items-center justify-content-between mb-0">
                        <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                            <span className="bg-skyblue-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                                <i className="ti ti-notes fs-16" />
                            </span>
                            <div className="overflow-hidden">
                                <h6 className="text-truncate mb-1">Online Classes Preparation</h6>
                                <p>
                                    <i className="ti ti-calendar me-2" />
                                    Added on : 24 May 2024
                                </p>
                            </div>
                        </div>
                        <span className="badge bg-light text-dark">02 Days</span>
                    </div>
                    <div className="d-sm-flex align-items-center justify-content-between mb-0">
                        <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                            <span className="bg-warning-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                                <i className="ti ti-package fs-16" />
                            </span>
                            <div className="overflow-hidden">
                                <h6 className="text-truncate mb-1">Exam Time Table Release</h6>
                                <p>
                                    <i className="ti ti-calendar me-2" />
                                    Added on : 24 May 2024
                                </p>
                            </div>
                        </div>
                        <span className="badge bg-light text-dark">06 Days</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoticeBoardCard;
