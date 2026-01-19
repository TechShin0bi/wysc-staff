"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";
import { Calendar } from "primereact/calendar";
import { Nullable } from "primereact/ts-helpers";
import { useState } from "react";

const SchedulesCard = () => {
    const [date, setDate] = useState<Nullable<Date>>(null);
    return (
        <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
                <div>
                    <h4 className="card-title">Schedules</h4>
                </div>
                <a href="#" className="link-primary fw-medium me-2" data-bs-toggle="modal" data-bs-target="#add_event">
                    <i className="ti ti-square-plus me-1" />
                    Add New
                </a>
            </div>
            <div className="card-body ">
                <Calendar className="datepickers mb-4" value={date} onChange={(e) => setDate(e.value)} inline />
                <h5 className="mb-3">Upcoming Events</h5>
                <div className="event-wrapper event-scroll">
                    {/* Event Item */}
                    <div className="border-start border-skyblue border-3 shadow-sm p-3 mb-3">
                        <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                            <span className="avatar p-1 me-2 bg-teal-transparent flex-shrink-0">
                                <i className="ti ti-user-edit text-info fs-20" />
                            </span>
                            <div className="flex-fill">
                                <h6 className="mb-1">Parents, Teacher Meet</h6>
                                <p className="d-flex align-items-center">
                                    <i className="ti ti-calendar me-1" />
                                    15 July 2024
                                </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                            <p className="mb-0">
                                <i className="ti ti-clock me-1" />
                                09:10AM - 10:50PM
                            </p>
                            <div className="avatar-list-stacked avatar-group-sm">
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-01.jpg" className="rounded-circle" alt="img" />
                                </span>
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-07.jpg" className="rounded-circle" alt="img" />
                                </span>
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-02.jpg" className="rounded-circle" alt="img" />
                                </span>
                            </div>
                        </div>
                    </div>
                    {/* /Event Item */}
                    {/* Event Item */}
                    <div className="border-start border-info border-3 shadow-sm p-3 mb-3">
                        <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                            <span className="avatar p-1 me-2 bg-info-transparent flex-shrink-0">
                                <i className="ti ti-user-edit fs-20" />
                            </span>
                            <div className="flex-fill">
                                <h6 className="mb-1">Parents, Teacher Meet</h6>
                                <p className="d-flex align-items-center">
                                    <i className="ti ti-calendar me-1" />
                                    15 July 2024
                                </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                            <p className="mb-0">
                                <i className="ti ti-clock me-1" />
                                09:10AM - 10:50PM
                            </p>
                            <div className="avatar-list-stacked avatar-group-sm">
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-05.jpg" className="rounded-circle" alt="img" />
                                </span>
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-06.jpg" className="rounded-circle" alt="img" />
                                </span>
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-07.jpg" className="rounded-circle" alt="img" />
                                </span>
                            </div>
                        </div>
                    </div>
                    {/* /Event Item */}
                    {/* Event Item */}
                    <div className="border-start border-danger border-3 shadow-sm p-3 mb-3">
                        <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                            <span className="avatar p-1 me-2 bg-danger-transparent flex-shrink-0">
                                <i className="ti ti-vacuum-cleaner fs-24" />
                            </span>
                            <div className="flex-fill">
                                <h6 className="mb-1">Vacation Meeting</h6>
                                <p className="d-flex align-items-center">
                                    <i className="ti ti-calendar me-1" />
                                    07 July 2024 - 07 July 2024
                                </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between">
                            <p className="mb-0">
                                <i className="ti ti-clock me-1" />
                                09:10 AM - 10:50 PM
                            </p>
                            <div className="avatar-list-stacked avatar-group-sm">
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-11.jpg" className="rounded-circle" alt="img" />
                                </span>
                                <span className="avatar border-0">
                                    <ImageWithBasePath src="/assets/img/parents/parent-13.jpg" className="rounded-circle" alt="img" />
                                </span>
                            </div>
                        </div>
                    </div>
                    {/* /Event Item */}
                </div>
            </div>
        </div>
    );
};

export default SchedulesCard;
