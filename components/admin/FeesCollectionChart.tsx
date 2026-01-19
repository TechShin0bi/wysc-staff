"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ApexOptions } from "apexcharts";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });


const FeesCollectionChart = () => {
    const feesBar: ApexOptions = {
        chart: { height: 275, type: "bar", stacked: true, toolbar: { show: false } },
        legend: {
            show: true,
            horizontalAlign: "left",
            position: "top",
            fontSize: "14px",
            labels: { colors: "#5D6369" },
        },
        plotOptions: { bar: { horizontal: false, columnWidth: "50%", borderRadius: 6, borderRadiusApplication: "end" } },
        colors: ["#3D5EE1", "#E9EDF4"],
        dataLabels: { enabled: false },
        stroke: { show: true, width: 2, colors: ["transparent"] },
        grid: { padding: { left: -8 } },
        xaxis: {
            categories: [
                "Q1: 2023",
                "Q1: 2023",
                "Q1: 2023",
                "Q1: 2023",
                "Q1: 2023",
                "uQ1: 2023l",
                "Q1: 2023",
                "Q1: 2023",
                "Q1: 2023",
            ],
        },
        yaxis: { tickAmount: 3, labels: { offsetX: -15 } },
        fill: { opacity: 1 },
        tooltip: { y: { formatter: (val: any) => "$ " + val + " thousands" } },
    };

    const series: any[] = [
        { name: "Collected Fee", data: [30, 40, 38, 40, 38, 30, 35, 38, 40] },
        { name: "Total Fee", data: [45, 50, 48, 50, 48, 40, 40, 50, 55] },
    ];

    return (
        <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
                <h4 className="card-title">Fees Collection</h4>
                <div className="dropdown">
                    <Link href="#" className="bg-white dropdown-toggle" data-bs-toggle="dropdown">
                        <i className="ti ti-calendar  me-2" />
                        Last 8 Quater
                    </Link>
                    <ul className="dropdown-menu mt-2 p-3">
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">
                                This Month
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">
                                This Year
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">
                                Last 12 Quater
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="dropdown-item rounded-1">
                                Last 16 Quater
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="card-body pb-0">
                <ReactApexChart id="fees-chart" options={feesBar} series={series} type="bar" height={270} />
            </div>
        </div>
    );
};

export default FeesCollectionChart;
