"use client";
import type { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), { ssr: false });

const EarningsAndExpenses = () => {
    const totalEarningArea: ApexOptions = {
        chart: { height: 90, type: "area", toolbar: { show: false }, sparkline: { enabled: true } },
        colors: ["#3D5EE1"],
        dataLabels: { enabled: false },
        stroke: { curve: "straight" },
        series: [{ name: "Earnings", data: [50, 55, 40, 50, 45, 55, 50] }],
    };
    const totalExpenseArea: ApexOptions = {
        chart: { height: 90, type: "area", toolbar: { show: false }, sparkline: { enabled: true } },
        colors: ["#E82646"],
        dataLabels: { enabled: false },
        stroke: { curve: "straight" },
        series: [{ name: "Expense", data: [40, 30, 60, 55, 50, 55, 40] }],
    };

    return (
        <div className="col-xxl-4 col-xl-6 d-flex flex-column">
            <div className="card flex-fill">
                <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between">
                        <div>
                            <h6 className="mb-1">Total Earnings</h6>
                            <h2>$64,522,24</h2>
                        </div>
                        <span className="avatar avatar-lg bg-primary">
                            <i className="ti ti-user-dollar" />
                        </span>
                    </div>
                </div>
                <ReactApexChart id="total-earning" options={totalEarningArea} series={totalEarningArea.series as any} type="area" height={90} />
            </div>
            <div className="card flex-fill">
                <div className="card-body">
                    <div className="d-flex align-items-center justify-content-between">
                        <div>
                            <h6 className="mb-1">Total Expenses</h6>
                            <h2>$60,522,24</h2>
                        </div>
                        <span className="avatar avatar-lg bg-danger">
                            <i className="ti ti-user-dollar" />
                        </span>
                    </div>
                </div>
                <ReactApexChart id="total-expenses" options={totalExpenseArea} series={totalExpenseArea.series as any} type="area" height={90} />
            </div>
        </div>
    );
};

export default EarningsAndExpenses;
