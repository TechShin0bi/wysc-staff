"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";
import Link from "next/link";

const StudentActivityCard = () => {
    return (
        <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
                <h4 className="card-title">Student Activity</h4>
                <div className="dropdown">
                    <Link href="#" className="bg-white dropdown-toggle" data-bs-toggle="dropdown">
                        <i className="ti ti-calendar me-2" />
                        This Month
                    </Link>
                    <ul className="dropdown-menu mt-2 p-3">
                        <li><Link href="#" className="dropdown-item rounded-1">This Month</Link></li>
                        <li><Link href="#" className="dropdown-item rounded-1">This Year</Link></li>
                        <li><Link href="#" className="dropdown-item rounded-1">Last Week</Link></li>
                    </ul>
                </div>
            </div>
            <div className="card-body">
                <div className="d-flex align-items-center overflow-hidden p-3 mb-3 border rounded">
                    <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                        <ImageWithBasePath src="/assets/img/students/student-09.jpg" alt="student" />
                    </span>
                    <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">1st place in "Chess”</h6>
                        <p>This event took place in Our School</p>
                    </div>
                </div>
                <div className="d-flex align-items-center overflow-hidden p-3 mb-3 border rounded">
                    <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                        <ImageWithBasePath src="/assets/img/students/student-12.jpg" alt="student" />
                    </span>
                    <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">Participated in "Carrom"</h6>
                        <p>Justin Lee participated in "Carrom"</p>
                    </div>
                </div>
                <div className="d-flex align-items-center overflow-hidden p-3 mb-3 border rounded">
                    <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                        <ImageWithBasePath src="/assets/img/students/student-11.jpg" alt="student" />
                    </span>
                    <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">1st place in "100M”</h6>
                        <p>This event took place in Our School</p>
                    </div>
                </div>
                <div className="d-flex align-items-center overflow-hidden p-3 mb-0 border rounded">
                    <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                        <ImageWithBasePath src="/assets/img/students/student-10.jpg" alt="student" />
                    </span>
                    <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">International conference</h6>
                        <p className="text-truncate">We attended international conference</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentActivityCard;
