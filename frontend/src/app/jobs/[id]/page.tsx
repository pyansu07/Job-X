"use client";
import Loading from "@/components/loading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppData } from "@/context/AppContext";
import axios from "axios";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  DollarSign,
  MapPin,
  Users,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import Link from "next/link";

// URLs
const JOB_SERVICE = "http://localhost:3002";
const APP_SERVICE = "http://localhost:3005"; // <--- NEW PORT

interface Job {
  id: number;
  title: string;
  company: string;
  description: string;
  location: string;
  salary: number;
  type: string;
  recruiter_id: number;
  created_at: string;
}

const JobPage = () => {
  const { id } = useParams();
  const { user, btnLoading } = useAppData();
  const router = useRouter();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  // Application State
  const [isApplying, setIsApplying] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [jobApplications, setJobApplications] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState("All");

  const token = Cookies.get("token");

  // 1. FETCH JOB DETAILS (Port 3002)
  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const { data } = await axios.get(`${JOB_SERVICE}/jobs/${id}`);
        setJob(data);
      } catch (error) {
        console.error(error);
        toast.error("Job not found");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchSingleJob();
  }, [id]);

  // 2. CHECK IF USER APPLIED (Port 3005)
  // We run this only if User is a Job Seeker
  useEffect(() => {
    const checkApplication = async () => {
      if (!user || user.role !== "jobseeker" || !id) return;
      try {
        const { data } = await axios.get(`${APP_SERVICE}/my-applications/${user.id}`);
        // Check if any of my applications match this job ID
        const exists = data.find((app: any) => app.job_id.toString() === id.toString());
        if (exists) setAlreadyApplied(true);
      } catch (error) {
        console.error("Error checking application status", error);
      }
    };
    checkApplication();
  }, [user, id]);

  // 3. APPLY HANDLER (Port 3005)
  const applyJobHandler = async () => {
    if (!user) return toast.error("Please login first");
    setIsApplying(true);

    try {
      await axios.post(`${APP_SERVICE}/applications`, {
        job_id: job?.id,
        applicant_id: user.id,
        recruiter_id: job?.recruiter_id
      });

      toast.success("Application Submitted! 🚀");
      setAlreadyApplied(true);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to apply");
    } finally {
      setIsApplying(false);
    }
  };

  // 4. FETCH APPLICANTS (Port 3005) - For Recruiter Only
  useEffect(() => {
    const fetchApplicants = async () => {
      if (user && job && user.id === job.recruiter_id) {
        try {
          const { data } = await axios.get(`${APP_SERVICE}/jobs/${id}/applications`);
          setJobApplications(data);
        } catch (error) {
          console.error("Failed to load applicants", error);
        }
      }
    };
    fetchApplicants();
  }, [user, job]);


  // 5. UPDATE STATUS (Port 3005) - Recruiter
  const updateStatus = async (appId: number, status: string) => {
    try {
      await axios.put(`${APP_SERVICE}/applications/${appId}`, { status });
      toast.success(`Applicant marked as ${status}`);
      // Refresh list
      const { data } = await axios.get(`${APP_SERVICE}/jobs/${id}/applications`);
      setJobApplications(data);
    } catch (error) {
      toast.error("Update failed");
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-secondary/30 pb-10">
      {job && (
        <div className="max-w-5xl mx-auto px-4 py-8">
          <Button variant={"ghost"} className="mb-6 gap-2" onClick={() => router.back()}>
            <ArrowRight size={18} /> Back to jobs
          </Button>

          <Card className="overflow-hidden shadow-lg border-2 mb-6">
            <div className="bg-blue-600 p-8 border-b">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1.5 rounded-full text-sm font-medium bg-green-100 text-green-600">
                      Open
                    </span>
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">{job.title}</h1>
                  <div className="flex items-center gap-2 text-base opacity-70 mb-2 text-white">
                    <Building2 size={18} /> <span>{job.company}</span>
                  </div>
                </div>

                {/* APPLY BUTTON (Job Seeker) */}
                {user && user.role === "jobseeker" && (
                  <div className="shrink-0">
                    {alreadyApplied ? (
                      <div className="flex items-center gap-2 px-6 py-3 rounded-lg bg-green-100 text-green-600 font-medium">
                        <CheckCircle2 size={20} /> Applied
                      </div>
                    ) : (
                      <Button onClick={applyJobHandler} disabled={isApplying} className="gap-2 h-12 px-8 bg-white text-black hover:bg-gray-100">
                        <Briefcase size={18} /> {isApplying ? "Sending..." : "Easy Apply"}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Job Info Grid */}
            <div className="p-8">
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="flex items-center gap-3 p-4 border rounded-lg"><MapPin className="text-blue-600" /> <div><p className="text-xs text-gray-500">Location</p><p className="font-bold">{job.location}</p></div></div>
                <div className="flex items-center gap-3 p-4 border rounded-lg"><DollarSign className="text-blue-600" /> <div><p className="text-xs text-gray-500">Salary</p><p className="font-bold">${job.salary}</p></div></div>
                <div className="flex items-center gap-3 p-4 border rounded-lg"><Users className="text-blue-600" /> <div><p className="text-xs text-gray-500">Type</p><p className="font-bold">{job.type}</p></div></div>
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Job Description</h2>
                <p className="text-gray-700 whitespace-pre-line">{job.description}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* APPLICANTS LIST (Recruiter) */}
      {user && job && user.id === job.recruiter_id && (
        <div className="w-[90%] md:w-2/3 container mx-auto mt-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Applicants ({jobApplications.length})</h2>

          {jobApplications.length === 0 ? (
            <div className="p-8 bg-white border rounded-xl text-center text-gray-500">No applicants yet.</div>
          ) : (
            <div className="space-y-4">
              {jobApplications.map((app) => (
                <div key={app.id} className="p-4 bg-white border rounded-xl flex justify-between items-center shadow-sm">
                  <div>
                    <p className="font-bold">Applicant ID: {app.applicant_id}</p>
                    <p className="text-sm text-gray-500">Status: <span className="font-medium text-blue-600">{app.status}</span></p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => updateStatus(app.id, "Rejected")}>Reject</Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => updateStatus(app.id, "Talentd")}>Talent</Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default JobPage;