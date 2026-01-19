"use client";
import Link from "next/link";

const TopSubjectsCard = () => {
    return (
        <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
                <h4 className="card-title">Top Subjects</h4>
                <div className="dropdown">
                    <Link href="#" className="bg-white dropdown-toggle" data-bs-toggle="dropdown">
                        <i className="ti ti-school-bell  me-2" />
                        Class II
                    </Link>
                    <ul className="dropdown-menu mt-2 p-3">
                        <li><Link href="#" className="dropdown-item rounded-1">Class I</Link></li>
                        <li><Link href="#" className="dropdown-item rounded-1">Class II</Link></li>
                        <li><Link href="#" className="dropdown-item rounded-1">Class III</Link></li>
                        <li><Link href="#" className="dropdown-item rounded-1">Class IV</Link></li>
                    </ul>
                </div>
            </div>
            <div className="card-body">
                <div className="alert alert-success d-flex align-items-center mb-24" role="alert">
                    <i className="ti ti-info-square-rounded me-2 fs-14" />
                    <div className="fs-14">These Result are obtained from the syllabus completion on the respective Class</div>
                </div>
                <ul className="list-group">
                    {[
                        { name: "Maths", width: "20%", cls: "bg-primary" },
                        { name: "Physics", width: "30%", cls: "bg-secondary" },
                        { name: "Chemistry", width: "40%", cls: "bg-info" },
                        { name: "Botany", width: "50%", cls: "bg-success" },
                        { name: "English", width: "70%", cls: "bg-warning" },
                        { name: "Spanish", width: "80%", cls: "bg-danger" },
                        { name: "Japanese", width: "85%", cls: "bg-primary" },
                    ].map((s) => (
                        <li className="list-group-item" key={s.name}>
                            <div className="row align-items-center">
                                <div className="col-sm-4">
                                    <p className="text-dark">{s.name}</p>
                                </div>
                                <div className="col-sm-8">
                                    <div className="progress progress-xs flex-grow-1">
                                        <div className={`progress-bar ${s.cls} rounded`} role="progressbar" style={{ width: s.width }} aria-valuemin={0} aria-valuemax={100} />
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default TopSubjectsCard;
