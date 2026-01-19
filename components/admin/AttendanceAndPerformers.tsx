"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";
import routes from "@/routes";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const AttendanceAndPerformers = () => {
    function SampleNextArrow(props: any) {
        const { style, onClick } = props;
        return (
            <div className="slick-nav slick-nav-next" style={{ ...style, display: "flex", top: "30%", right: "30%" }} onClick={onClick}>
                <i className="fas fa-chevron-right" style={{ color: "#677788" }}></i>
            </div>
        );
    }
    function SamplePrevArrow(props: any) {
        const { style, onClick } = props;
        return (
            <div className="slick-nav slick-nav-prev" style={{ ...style, display: "flex", top: "30%", left: "30%" }} onClick={onClick}>
                <i className="fas fa-chevron-left" style={{ color: "#677788" }}></i>
            </div>
        );
    }

    const student = {
        dots: false,
        autoplay: false,
        slidesToShow: 1,
        speed: 500,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
    } as const;
    const teacher = {
        dots: false,
        autoplay: false,
        slidesToShow: 1,
        speed: 500,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
    } as const;

    const [studentDonutChart] = useState<any>({
        chart: { height: 218, width: 218, type: "donut", toolbar: { show: false } },
        legend: { show: false },
        colors: ["#3D5EE1", "#6FCCD8"],
        series: [3610, 44],
        responsive: [{ breakpoint: 480, options: { chart: { width: 180 } } }],
    });
    const [teacherDonutChart] = useState<any>({
        chart: { height: 218, width: 218, type: "donut", toolbar: { show: false } },
        legend: { show: false },
        colors: ["#3D5EE1", "#6FCCD8"],
        series: [346, 54],
        responsive: [{ breakpoint: 480, options: { chart: { width: 180 } } }],
    });
    const [staffDonutChart] = useState<any>({
        chart: { height: 218, width: 218, type: "donut", toolbar: { show: false } },
        legend: { show: false },
        colors: ["#3D5EE1", "#6FCCD8"],
        series: [620, 80],
        responsive: [{ breakpoint: 480, options: { chart: { width: 180 } } }],
    });

    return (
        <>
            <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between">
                    <h4 className="card-title">Attendance</h4>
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
                    <div className="list-tab mb-4">
                        <ul className="nav">
                            <li>
                                <Link href="#" className="active" data-bs-toggle="tab" data-bs-target="#students">
                                    Students
                                </Link>
                            </li>
                            <li>
                                <Link href="#" data-bs-toggle="tab" data-bs-target="#teachers">
                                    Teachers
                                </Link>
                            </li>
                            <li>
                                <Link href="#" data-bs-toggle="tab" data-bs-target="#staff">
                                    Staff
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="tab-content">
                        <div className="tab-pane fade active show" id="students">
                            <div className="row gx-3">
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>28</h5>
                                            <p className="fs-12">Emergency</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>01</h5>
                                            <p className="fs-12">Absent</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>01</h5>
                                            <p className="fs-12">Late</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-center">
                                <ReactApexChart id="student-chart" className="mb-4" options={studentDonutChart} series={studentDonutChart.series} type="donut" height={210} />
                                <Link href={routes.studentAttendance} className="btn btn-light">
                                    <i className="ti ti-calendar-share me-1" />
                                    View All
                                </Link>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="teachers">
                            <div className="row gx-3">
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>30</h5>
                                            <p className="fs-12">Emergency</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>03</h5>
                                            <p className="fs-12">Absent</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>03</h5>
                                            <p className="fs-12">Late</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-center">
                                <ReactApexChart id="teacher-chart" className="mb-4" options={teacherDonutChart} series={teacherDonutChart.series} type="donut" height={210} />
                                <Link href="teacher-attendance" className="btn btn-light">
                                    <i className="ti ti-calendar-share me-1" />
                                    View All
                                </Link>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="staff">
                            <div className="row gx-3">
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>45</h5>
                                            <p className="fs-12">Emergency</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>01</h5>
                                            <p className="fs-12">Absent</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-sm-4">
                                    <div className="card bg-light-300 shadow-none border-0">
                                        <div className="card-body p-3 text-center">
                                            <h5>10</h5>
                                            <p className="fs-12">Late</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-center">
                                <ReactApexChart id="staff-chart" className="mb-4" options={staffDonutChart} series={staffDonutChart.series} type="donut" height={210} />
                                <Link href={routes.studentAttendance} className="btn btn-light">
                                    <i className="ti ti-calendar-share me-1" />
                                    View All
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row flex-fill">
                {/* Best Performer */}
                <div className="col-sm-6 d-flex flex-column">
                    <div className="bg-success-800 p-3 br-5 text-center flex-fill mb-4 pb-0  owl-height bg-01">
                        <Slider {...student} className="owl-carousel student-slider h-100">
                            <div className="item h-100">
                                <div className="d-flex justify-content-between flex-column h-100">
                                    <div>
                                        <h5 className="mb-3 text-white">Best Performer</h5>
                                        <h4 className="mb-1 text-white">Rubell</h4>
                                        <p className="text-light">Physics Teacher</p>
                                    </div>
                                    <ImageWithBasePath src="/assets/img/performer/performer-01.png" alt="img" />
                                </div>
                            </div>
                            <div className="item h-100">
                                <div className="d-flex justify-content-between flex-column h-100">
                                    <div>
                                        <h5 className="mb-3 text-white">Best Performer</h5>
                                        <h4 className="mb-1 text-white">George Odell</h4>
                                        <p className="text-light">English Teacher</p>
                                    </div>
                                    <ImageWithBasePath src="/assets/img/performer/performer-02.png" alt="img" />
                                </div>
                            </div>
                        </Slider>
                    </div>
                </div>
                {/* /Best Performer */}
                {/* Star Students */}
                <div className="col-sm-6 d-flex flex-column">
                    <div className="bg-info p-3 br-5 text-center flex-fill mb-4 pb-0 owl-height bg-02">
                        <Slider {...teacher} className="owl-carousel teacher-slider h-100">
                            <div className="item h-100">
                                <div className="d-flex justify-content-between flex-column h-100">
                                    <div>
                                        <h5 className="mb-3 text-white">Star Students</h5>
                                        <h4 className="mb-1 text-white">Tenesa</h4>
                                        <p className="text-light">XII, A</p>
                                    </div>
                                    <ImageWithBasePath src="/assets/img/performer/student-performer-01.png" alt="img" />
                                </div>
                            </div>
                            <div className="item h-100">
                                <div className="d-flex justify-content-between flex-column h-100">
                                    <div>
                                        <h5 className="mb-3 text-white">Star Students</h5>
                                        <h4 className="mb-1 text-white">Michael </h4>
                                        <p>XII, B</p>
                                    </div>
                                    <ImageWithBasePath src="/assets/img/performer/student-performer-02.png" alt="img" />
                                </div>
                            </div>
                        </Slider>
                    </div>
                </div>
                {/* /Star Students */}
            </div>
        </>
    );
};

export default AttendanceAndPerformers;
