"use client";
import routes from "@/routes";
import dynamic from "next/dynamic";
import Link from "next/link";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

const QuickLinks = () => {
    const settings = {
        dots: false,
        autoplay: false,
        arrows: false,
        slidesToShow: 2,
        margin: 24,
        speed: 500,
        responsive: [
            { breakpoint: 1500, settings: { slidesToShow: 2 } },
            { breakpoint: 1400, settings: { slidesToShow: 2 } },
            { breakpoint: 992, settings: { slidesToShow: 2 } },
            { breakpoint: 800, settings: { slidesToShow: 2 } },
            { breakpoint: 776, settings: { slidesToShow: 2 } },
            { breakpoint: 567, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
                <h4 className="card-title">Quick Links</h4>
            </div>
            <div className="card-body pb-1">
                <Slider {...settings} className="owl-carousel link-slider">
                    <div className="item">
                        <Link href={routes.classTimetable} className="d-block bg-success-transparent ronded p-2 text-center mb-3 class-hover">
                            <div className="avatar avatar-lg border p-1 border-success rounded-circle mb-2">
                                <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-success rounded-circle">
                                    <i className="ti ti-calendar" />
                                </span>
                            </div>
                            <p className="text-dark">Calendar</p>
                        </Link>
                        <Link href={routes.feesGroup} className="d-block bg-secondary-transparent ronded p-2 text-center mb-3 class-hover">
                            <div className="avatar avatar-lg border p-1 border-secondary rounded-circle mb-2">
                                <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-secondary rounded-circle">
                                    <i className="ti ti-license" />
                                </span>
                            </div>
                            <p className="text-dark">Fees</p>
                        </Link>
                    </div>
                    <div className="item">
                        <Link href={routes.examResult} className="d-block bg-primary-transparent ronded p-2 text-center mb-3 class-hover">
                            <div className="avatar avatar-lg border p-1 border-primary rounded-circle mb-2">
                                <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-primary rounded-circle">
                                    <i className="ti ti-hexagonal-prism" />
                                </span>
                            </div>
                            <p className="text-dark">Exam Result</p>
                        </Link>
                        <Link href={routes.classHomeWork} className="d-block bg-danger-transparent ronded p-2 text-center mb-3 class-hover">
                            <div className="avatar avatar-lg border p-1 border-danger rounded-circle mb-2">
                                <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-danger rounded-circle">
                                    <i className="ti ti-report-money" />
                                </span>
                            </div>
                            <p className="text-dark">Home Works</p>
                        </Link>
                    </div>
                    <div className="item">
                        <Link href={routes.studentAttendance} className="d-block bg-warning-transparent ronded p-2 text-center mb-3 class-hover">
                            <div className="avatar avatar-lg border p-1 border-warning rounded-circle mb-2">
                                <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-warning rounded-circle">
                                    <i className="ti ti-calendar-share" />
                                </span>
                            </div>
                            <p className="text-dark">Attendance</p>
                        </Link>
                        <Link href={routes.attendanceReport} className="d-block bg-skyblue-transparent ronded p-2 text-center mb-3 class-hover">
                            <div className="avatar avatar-lg border p-1 border-skyblue rounded-circle mb-2">
                                <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-pending rounded-circle">
                                    <i className="ti ti-file-pencil" />
                                </span>
                            </div>
                            <p className="text-dark">Reports</p>
                        </Link>
                    </div>
                </Slider>
            </div>
        </div>
    );
};

export default QuickLinks;
