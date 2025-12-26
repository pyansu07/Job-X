"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import JobCard from "@/components/job-card"; 
import { useAppData } from "@/context/AppContext"; // Fixed import name

// Helper interface for Job Data
export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: number;
  description: string;
  created_at: string;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAppData();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      // FIX 1: Point directly to port 3002/jobs
      // FIX 2: Backend returns an array directly, so we use res.data
      const res = await axios.get("http://localhost:3002/jobs");
      setJobs(res.data); 
    } catch (err) {
      console.error("Failed to fetch jobs", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-20 text-lg">Loading Jobs...</div>;

  return (
    <div className="container mx-auto p-6 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Latest Job Openings</h1>
      
      {jobs.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed">
            <p className="text-gray-500 text-lg">No jobs available right now.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}