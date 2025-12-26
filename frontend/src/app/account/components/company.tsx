"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PlusCircle, Briefcase } from "lucide-react";
import axios from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useAppData } from "@/context/AppContext"; // Import Context

// Point to your Job Service
const JOB_SERVICE_URL = "http://localhost:3002"; 

const Company = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAppData(); // Get Logged in User
  
  const [jobData, setJobData] = useState({
    title: "",
    company: "",
    description: "",
    location: "",
    salary: "",
    type: "Full-time",
  });

  const handleChange = (e: any) => {
    setJobData({ ...jobData, [e.target.name]: e.target.value });
  };

  const handlePostJob = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    const token = Cookies.get("token");

    if (!user) {
        toast.error("You must be logged in");
        return;
    }

    try {
      await axios.post(`${JOB_SERVICE_URL}/jobs`, 
        {
          ...jobData,
          salary: Number(jobData.salary),
          recruiter_id: Number(user.id) // <--- SEND RECRUITER ID
        }, 
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      toast.success("Job Posted Successfully!");
      setJobData({ title: "", company: "", description: "", location: "", salary: "", type: "Full-time" });
      router.refresh();

    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border border-gray-200 rounded-2xl p-6 shadow-sm bg-white">
      <div className="flex items-center gap-2 mb-6 border-b pb-4">
        <Briefcase className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-800">Recruiter Dashboard</h2>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Post a New Job</h3>
        
        <form onSubmit={handlePostJob} className="grid gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Job Title</Label>
              <Input name="title" placeholder="e.g. Senior Developer" value={jobData.title} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input name="company" placeholder="e.g. Tesla" value={jobData.company} onChange={handleChange} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea name="description" placeholder="Job details..." value={jobData.description} onChange={handleChange} required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Location</Label>
              <Input name="location" placeholder="e.g. Remote / NY" value={jobData.location} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label>Salary ($)</Label>
              <Input name="salary" type="number" placeholder="e.g. 120000" value={jobData.salary} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <select 
                name="type" 
                value={jobData.type} 
                onChange={handleChange}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full mt-2">
            {loading ? "Posting..." : <><PlusCircle className="mr-2 h-4 w-4" /> Post Job</>}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Company;