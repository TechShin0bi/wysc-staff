"use client";
import AdminDashboardModal from "@/components/admin/adminDashboardModal";
import AdminHeader from "@/components/admin/AdminHeader";
import AlertMessage from "@/components/admin/AlertMessage";
import AttendanceAndPerformers from "@/components/admin/AttendanceAndPerformers";
import ClassRoutineCard from "@/components/admin/ClassRoutineCard";
import DashboardHero from "@/components/admin/DashboardHero";
import EarningsAndExpenses from "@/components/admin/EarningsAndExpenses";
import FeesCollectionChart from "@/components/admin/FeesCollectionChart";
import LeaveRequestsCard from "@/components/admin/LeaveRequestsCard";
import NoticeBoardCard from "@/components/admin/NoticeBoardCard";
import PerformanceDonut from "@/components/admin/PerformanceDonut";
import LinksSection from "@/components/admin/LinksSection";
import QuickLinks from "@/components/admin/QuickLinks";
import SchedulesCard from "@/components/admin/SchedulesCard";
import StatsSection from "@/components/admin/StatsSection";
import StudentActivityCard from "@/components/admin/StudentActivityCard";
import TodoCard from "@/components/admin/TodoCard";
import TopSubjectsCard from "@/components/admin/TopSubjectsCard";
import routes from "@/routes";
import "bootstrap-daterangepicker/daterangepicker.css";
import Link from "next/link";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";

const AdminDashboard = () => {

  return (
    <>
      {/* Page Wrapper */}
      <div className="page-wrapper">
        <div className="content">
          <>
            {/* Page Header */}
            <AdminHeader />
            {/* /Page Header */}
            <div className="row">
              <div className="col-md-12">
                <AlertMessage />
                {/* Dashboard Content */}
                <DashboardHero />
                {/* /Dashboard Content */}
              </div>
            </div>
            <StatsSection />
            <div className="row">
              {/* Schedules */}
              <div className="col-xxl-4 col-xl-6 col-md-12 d-flex">
                <SchedulesCard />
              </div>
              {/* /Schedules */}
              {/* Attendance */}
              <div className="col-xxl-4 col-xl-6 col-md-12 d-flex flex-column">
                <AttendanceAndPerformers />
              </div>
              {/* /Attendance */}
              <div className="col-xxl-4 col-md-12 d-flex flex-column">
                {/* Quick Links */}
                <QuickLinks />
                {/* /Quick Links */}
                {/* Class Routine */}
                <ClassRoutineCard />
                {/* /Class Routine */}
                {/* Class Wise Performance */}
                <PerformanceDonut />
                {/* /Class Wise Performance */}
              </div>
            </div>
            <div className="row">
              {/* Fees Collection */}
              <div className="col-xxl-8 col-xl-6 d-flex">
                <FeesCollectionChart />
              </div>
              {/* /Fees Collection */}
              {/* Leave Requests */}
              <div className="col-xxl-4 col-xl-6 d-flex">
                <LeaveRequestsCard />
              </div>
              {/* /Leave Requests */}
            </div>
            <LinksSection />
            <div className="row">
              {/* Total Earnings */}
              <EarningsAndExpenses />
              {/* /Total Earnings */}
              {/* Notice Board */}
              <div className="col-xxl-5 col-xl-12 order-3 order-xxl-2 d-flex">
                <NoticeBoardCard />
              </div>
              {/* /Notice Board */}
              {/* Fees Collection */}
              <div className="col-xxl-3 col-xl-6 order-2 order-xxl-3 d-flex flex-column">
                <div className="card flex-fill mb-2">
                  <div className="card-body">
                    <p className="mb-2">Total Fees Collected</p>
                    <div className="d-flex align-items-end justify-content-between">
                      <h4>$25,000,02</h4>
                      <span className="badge badge-soft-success">
                        <i className="ti ti-chart-line me-1" />
                        1.2%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card flex-fill mb-2">
                  <div className="card-body">
                    <p className="mb-2">Fine Collected till date</p>
                    <div className="d-flex align-items-end justify-content-between">
                      <h4>$4,56,64</h4>
                      <span className="badge badge-soft-danger">
                        <i className="ti ti-chart-line me-1" />
                        1.2%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card flex-fill mb-2">
                  <div className="card-body">
                    <p className="mb-2">Student Not Paid</p>
                    <div className="d-flex align-items-end justify-content-between">
                      <h4>$545</h4>
                      <span className="badge badge-soft-info">
                        <i className="ti ti-chart-line me-1" />
                        1.2%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="card flex-fill mb-4">
                  <div className="card-body">
                    <p className="mb-2">Total Outstanding</p>
                    <div className="d-flex align-items-end justify-content-between">
                      <h4>$4,56,64</h4>
                      <span className="badge badge-soft-danger">
                        <i className="ti ti-chart-line me-1" />
                        1.2%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* /Fees Collection */}
            </div>
            <div className="row">
              {/* Top Subjects */}
              <div className="col-xxl-4 col-xl-6 d-flex">
                <TopSubjectsCard />
              </div>
              {/* /Top Subjects */}
              {/* Student Activity */}
              <div className="col-xxl-4 col-xl-6 d-flex">
                <StudentActivityCard />
              </div>
              {/* /Student Activity */}
              {/* Todo */}
              <div className="col-xxl-4 col-xl-12 d-flex">
                <TodoCard />
              </div>
              {/* /Todo */}
            </div>
          </>
        </div>
      </div>
      {/* /Page Wrapper */}
      <AdminDashboardModal />
    </>
  );
};

export default AdminDashboard;
