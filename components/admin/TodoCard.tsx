"use client";
import Link from "next/link";

const TodoCard = () => {
    return (
        <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
                <h4 className="card-title">Todo</h4>
                <div className="dropdown">
                    <Link href="#" className="bg-white dropdown-toggle" data-bs-toggle="dropdown">
                        <i className="ti ti-calendar me-2" />
                        Today
                    </Link>
                    <ul className="dropdown-menu mt-2 p-3">
                        <li><Link href="#" className="dropdown-item rounded-1">This Month</Link></li>
                        <li><Link href="#" className="dropdown-item rounded-1">This Year</Link></li>
                        <li><Link href="#" className="dropdown-item rounded-1">Last Week</Link></li>
                    </ul>
                </div>
            </div>
            <div className="card-body">
                <ul className="list-group list-group-flush todo-list">
                    <li className="list-group-item py-3 px-0 pt-0">
                        <div className="d-sm-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center overflow-hidden me-2 todo-strike-content">
                                <div className="form-check form-check-md me-2">
                                    <input className="form-check-input" type="checkbox" defaultChecked />
                                </div>
                                <div className="overflow-hidden">
                                    <h6 className="mb-1 text-truncate">Send Reminder to Students</h6>
                                    <p>01:00 PM</p>
                                </div>
                            </div>
                            <span className="badge badge-soft-success mt-2 mt-sm-0">Compeleted</span>
                        </div>
                    </li>
                    <li className="list-group-item py-3 px-0">
                        <div className="d-sm-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center overflow-hidden me-2">
                                <div className="form-check form-check-md me-2">
                                    <input className="form-check-input" type="checkbox" />
                                </div>
                                <div className="overflow-hidden">
                                    <h6 className="mb-1 text-truncate">Create Routine to new staff</h6>
                                    <p>04:50 PM</p>
                                </div>
                            </div>
                            <span className="badge badge-soft-skyblue mt-2 mt-sm-0">Inprogress</span>
                        </div>
                    </li>
                    <li className="list-group-item py-3 px-0">
                        <div className="d-sm-flex align-items-center justify-content-between">
                            <div className="d-flex align-items-center overflow-hidden me-2">
                                <div className="form-check form-check-md me-2">
                                    <input className="form-check-input" type="checkbox" />
                                </div>
                                <div className="overflow-hidden">
                                    <h6 className="mb-1 text-truncate">Extra Class Info to Students</h6>
                                    <p>04:55 PM</p>
                                </div>
                            </div>
                            <span className="badge badge-soft-danger mt-2 mt-sm-0">Pending</span>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default TodoCard;
