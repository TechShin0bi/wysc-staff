"use client";
import ImageWithBasePath from "@/components/imageWithBasePath";
import Link from "next/link";

const DashboardHero = () => {
    return (
        <div className="card bg-dark">
            <div className="overlay-img">
                <ImageWithBasePath src="/assets/img/bg/shape-04.png" alt="img" className="img-fluid shape-01" />
                <ImageWithBasePath src="/assets/img/bg/shape-01.png" alt="img" className="img-fluid shape-02" />
                <ImageWithBasePath src="/assets/img/bg/shape-02.png" alt="img" className="img-fluid shape-03" />
                <ImageWithBasePath src="/assets/img/bg/shape-03.png" alt="img" className="img-fluid shape-04" />
            </div>
            <div className="card-body">
                <div className="d-flex align-items-xl-center justify-content-xl-between flex-xl-row flex-column">
                    <div className="mb-3 mb-xl-0">
                        <div className="d-flex align-items-center flex-wrap mb-2">
                            <h1 className="text-white me-2">Welcome Back, Mr. Herald</h1>
                            <Link href="profile" className="avatar avatar-sm img-rounded bg-gray-800 dark-hover">
                                <i className="ti ti-edit text-white" />
                            </Link>
                        </div>
                        <p className="text-white">Have a Good day at work</p>
                    </div>
                    <p className="text-white custom-text-white">
                        <i className="ti ti-refresh me-1" />
                        Updated Recently on 15 Jun 2024
                    </p>
                </div>
            </div>
        </div>
    );
};

export default DashboardHero;
