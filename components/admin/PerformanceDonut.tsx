"use client";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import Link from "next/link";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const PerformanceDonut = () => {
    const classDonutChart: ApexOptions = {
        chart: { height: 218, width: 218, type: "donut", toolbar: { show: false } },
        labels: ["Good", "Average", "Below Average"],
        legend: { show: false },
        dataLabels: { enabled: false },
        yaxis: { tickAmount: 3, labels: { offsetX: -15 } },
        grid: { padding: { left: -8 } },
        colors: ["#3D5EE1", "#EAB300", "#E82646"],
        responsive: [{ breakpoint: 480, options: { chart: { width: 180 } } }],
    };
    const series: number[] = [45, 11, 2];

    return (
        <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
                <h4 className="card-title">Performance</h4>
                <div className="dropdown">
                    <Link href="#" className="bg-white dropdown-toggle" data-bs-toggle="dropdown">
                        <i className="ti ti-school-bell  me-2" />
                        Class II
                    </Link>
                    <ul className="dropdown-menu mt-2 p-3">
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">Class I</Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">Class II</Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">Class III</Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">Class IV</Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="card-body">
                <div className="d-md-flex align-items-center justify-content-between">
                    <div className="me-md-3 mb-3 mb-md-0 w-100">
                        <div className="border border-dashed p-3 rounded d-flex align-items-center justify-content-between mb-1">
                            <p className="mb-0 me-2">
                                <i className="ti ti-arrow-badge-down-filled me-2 text-primary" />
                                Top
                            </p>
                            <h5>45</h5>
                        </div>
                        <div className="border border-dashed p-3 rounde d-flex align-items-center justify-content-between mb-1">
                            <p className="mb-0 me-2">
                                <i className="ti ti-arrow-badge-down-filled me-2 text-warning" />
                                Average
                            </p>
                            <h5>11</h5>
                        </div>
                        <div className="border border-dashed p-3 rounded d-flex align-items-center justify-content-between mb-0">
                            <p className="mb-0 me-2">
                                <i className="ti ti-arrow-badge-down-filled me-2 text-danger" />
                                Below Avg
                            </p>
                            <h5>02</h5>
                        </div>
                    </div>
                    <ReactApexChart id="class-chart" className="text-center text-md-left" options={classDonutChart} series={series} type="donut" />
                </div>
            </div>
        </div>
    );
};

export default PerformanceDonut;
