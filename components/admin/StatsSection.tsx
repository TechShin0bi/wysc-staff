"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";
import dynamic from "next/dynamic";
const CountUp = dynamic(() => import("react-countup"), { ssr: false });

const StatsSection = () => {
    return (
        <div className="row">
            {/* Total Students */}
            <div className="col-xxl-3 col-sm-6 d-flex">
                <div className="card flex-fill animate-card border-0">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="avatar avatar-xl bg-danger-transparent me-2 p-1">
                                <ImageWithBasePath src="/assets/img/icons/student.svg" alt="img" />
                            </div>
                            <div className="overflow-hidden flex-fill">
                                <div className="d-flex align-items-center justify-content-between">
                                    <h2 className="counter">
                                        <CountUp end={3654} />
                                    </h2>
                                    <span className="badge bg-danger">1.2%</span>
                                </div>
                                <p>Total Students</p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                            <p className="mb-0">
                                Active : <span className="text-dark fw-semibold">3643</span>
                            </p>
                            <span className="text-light">|</span>
                            <p>
                                Inactive : <span className="text-dark fw-semibold">11</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Total Students */}
            {/* Total Teachers */}
            <div className="col-xxl-3 col-sm-6 d-flex">
                <div className="card flex-fill animate-card border-0">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="avatar avatar-xl me-2 bg-secondary-transparent p-1">
                                <ImageWithBasePath src="/assets/img/icons/teacher.svg" alt="img" />
                            </div>
                            <div className="overflow-hidden flex-fill">
                                <div className="d-flex align-items-center justify-content-between">
                                    <h2 className="counter">
                                        <CountUp end={284} />
                                    </h2>
                                    <span className="badge bg-pending">1.2%</span>
                                </div>
                                <p>Total Teachers</p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                            <p className="mb-0">
                                Active : <span className="text-dark fw-semibold">254</span>
                            </p>
                            <span className="text-light">|</span>
                            <p>
                                Inactive : <span className="text-dark fw-semibold">30</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Total Teachers */}
            {/* Total Staff */}
            <div className="col-xxl-3 col-sm-6 d-flex">
                <div className="card flex-fill animate-card border-0">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="avatar avatar-xl me-2 bg-warning-transparent p-1">
                                <ImageWithBasePath src="/assets/img/icons/staff.svg" alt="img" />
                            </div>
                            <div className="overflow-hidden flex-fill">
                                <div className="d-flex align-items-center justify-content-between">
                                    <h2 className="counter">
                                        <CountUp end={162} />
                                    </h2>
                                    <span className="badge bg-warning">1.2%</span>
                                </div>
                                <p>Total Staff</p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                            <p className="mb-0">
                                Active : <span className="text-dark fw-semibold">161</span>
                            </p>
                            <span className="text-light">|</span>
                            <p>
                                Inactive : <span className="text-dark fw-semibold">02</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Total Staff */}
            {/* Total Subjects */}
            <div className="col-xxl-3 col-sm-6 d-flex">
                <div className="card flex-fill animate-card border-0">
                    <div className="card-body">
                        <div className="d-flex align-items-center">
                            <div className="avatar avatar-xl me-2 bg-success-transparent p-1">
                                <ImageWithBasePath src="/assets/img/icons/subject.svg" alt="img" />
                            </div>
                            <div className="overflow-hidden flex-fill">
                                <div className="d-flex align-items-center justify-content-between">
                                    <h2 className="counter">
                                        <CountUp end={82} />
                                    </h2>
                                    <span className="badge bg-success">1.2%</span>
                                </div>
                                <p>Total Subjects</p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                            <p className="mb-0">
                                Active : <span className="text-dark fw-semibold">81</span>
                            </p>
                            <span className="text-light">|</span>
                            <p>
                                Inactive : <span className="text-dark fw-semibold">01</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* /Total Subjects */}
        </div>
    );
};

export default StatsSection;
