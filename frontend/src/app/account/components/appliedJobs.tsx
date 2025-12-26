"use client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button"; // Assuming you have a Button component
import { Application } from "@/type";
import {
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  Eye,
  XCircle,
  Building2,
  Calendar,
} from "lucide-react";
import Link from "next/link";
import React from "react";

interface AppliedJobsProps {
  applications: Application[];
}

const AppliedJobs: React.FC<AppliedJobsProps> = ({ applications = [] }) => {  const getStatusConfig = (status: string) => {
    switch (status.toLowerCase()) {
      case "hired":
      case "talentd": // Keeping your specific case
        return {
          icon: CheckCircle2,
          color: "text-green-700 dark:text-green-400",
          bg: "bg-green-50 dark:bg-green-900/20",
          border: "border-green-200 dark:border-green-800",
          label: "Hired",
        };
      case "rejected":
        return {
          icon: XCircle,
          color: "text-red-700 dark:text-red-400",
          bg: "bg-red-50 dark:bg-red-900/20",
          border: "border-red-200 dark:border-red-800",
          label: "Rejected",
        };
      case "interviewing":
        return {
          icon: Clock,
          color: "text-blue-700 dark:text-blue-400",
          bg: "bg-blue-50 dark:bg-blue-900/20",
          border: "border-blue-200 dark:border-blue-800",
          label: "Interviewing",
        };
      default:
        return {
          icon: Clock,
          color: "text-yellow-700 dark:text-yellow-400",
          bg: "bg-yellow-50 dark:bg-yellow-900/20",
          border: "border-yellow-200 dark:border-yellow-800",
          label: status || "Pending",
        };
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          My Applications
        </h1>
        <p className="text-slate-500 mt-2">
          Track the status of your current job applications.
        </p>
      </div>

      <Card className="shadow-sm border border-slate-200 overflow-hidden bg-white dark:bg-slate-950">
        {/* Table Header-ish Row */}
        <div className="bg-slate-50/50 dark:bg-slate-900/50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Briefcase size={18} className="text-slate-500" />
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {applications.length} Applications
            </span>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {applications && applications.length > 0 ? (
            applications.map((a) => {
              const statusConfig = getStatusConfig(a.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div
                  key={a.application_id}
                  className="p-6 hover:bg-slate-50/80 transition-colors group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    {/* Left: Job Info */}
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {a.job_title}
                        </h3>
                        <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                          <Building2 size={14} />
                          <span>Tech Corp Inc.</span> {/* Replace with dynamic company if available */}
                          <span>•</span>
                          <span>Job ID: #{a.job_id}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {/* Salary Badge */}
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200">
                          <DollarSign size={12} />
                          <span>₹ {a.job_salary.toLocaleString()}</span>
                        </div>
                        
                        {/* Date Badge (Mockup - replace with real date if available) */}
                         <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200">
                          <Calendar size={12} />
                          <span>Applied recently</span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Status & Action */}
                    <div className="flex flex-row sm:flex-col items-center sm:items-end gap-4 sm:gap-6 shrink-0 justify-between sm:justify-center w-full sm:w-auto mt-2 sm:mt-0">
                      
                      {/* Status Pill */}
                      <div
                        className={`flex items-center gap-2 px-4 py-1.5 rounded-full border ${statusConfig.bg} ${statusConfig.border}`}
                      >
                        <StatusIcon
                          size={16}
                          className={statusConfig.color}
                        />
                        <span
                          className={`font-semibold text-sm capitalize ${statusConfig.color}`}
                        >
                          {statusConfig.label}
                        </span>
                      </div>

                      {/* View Button */}
                      <Link href={`/jobs/${a.job_id}`} className="w-full sm:w-auto">
                        <Button variant="outline" size="sm" className="w-full gap-2 border-slate-200 hover:border-blue-300 hover:text-blue-600">
                          <Eye size={16} />
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            // Empty State
            <div className="flex flex-col items-center justify-center py-16 text-center px-4">
              <div className="bg-slate-50 rounded-full p-4 mb-4">
                <Briefcase className="h-10 w-10 text-slate-300" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">
                No applications yet
              </h3>
              <p className="text-slate-500 max-w-sm mt-2 mb-6">
                You haven't applied to any jobs yet. Start browsing to find your next opportunity.
              </p>
              <Link href="/jobs">
                <Button>Browse Jobs</Button>
              </Link>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default AppliedJobs;