"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";
import Link from "next/link";

const ClassRoutineCard = () => {
    return (
        <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
                <h4 className="card-title">Class Routine</h4>
                <Link href="#" className="link-primary fw-medium" data-bs-toggle="modal" data-bs-target="#add_class_routine">
                    <i className="ti ti-square-plus me-1" />
                    Add New
                </Link>
            </div>
            <div className="card-body">
                <div className="d-flex align-items-center rounded border p-3 mb-3">
                    <span className="avatar avatar-md flex-shrink-0 border rounded me-2">
                        <ImageWithBasePath src="/assets/img/teachers/teacher-01.jpg" className="rounded" alt="Profile" />
                    </span>
                    <div className="w-100">
                        <p className="mb-1">Oct 2024</p>
                        <div className="progress progress-xs  flex-grow-1 mb-1">
                            <div className="progress-bar progress-bar-striped progress-bar-animated bg-primary rounded" role="progressbar" style={{ width: "80%" }} aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} />
                        </div>
                    </div>
                </div>
                <div className="d-flex align-items-center rounded border p-3 mb-3">
                    <span className="avatar avatar-md flex-shrink-0 border rounded me-2">
                        <ImageWithBasePath src="/assets/img/teachers/teacher-02.jpg" className="rounded" alt="Profile" />
                    </span>
                    <div className="w-100">
                        <p className="mb-1">Nov 2024</p>
                        <div className="progress progress-xs  flex-grow-1 mb-1">
                            <div className="progress-bar progress-bar-striped progress-bar-animated bg-warning rounded" role="progressbar" style={{ width: "80%" }} aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} />
                        </div>
                    </div>
                </div>
                <div className="d-flex align-items-center rounded border p-3 mb-0">
                    <span className="avatar avatar-md flex-shrink-0 border rounded me-2">
                        <ImageWithBasePath src="/assets/img/teachers/teacher-03.jpg" className="rounded" alt="Profile" />
                    </span>
                    <div className="w-100">
                        <p className="mb-1">Oct 2024</p>
                        <div className="progress progress-xs  flex-grow-1 mb-1">
                            <div className="progress-bar progress-bar-striped progress-bar-animated bg-success rounded" role="progressbar" style={{ width: "80%" }} aria-valuenow={80} aria-valuemin={0} aria-valuemax={100} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClassRoutineCard;
