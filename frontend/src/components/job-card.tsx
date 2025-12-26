import React from "react";
import Link from "next/link";
import { MapPin, Building2, Clock, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Job } from "@/app/jobs/page"; // Import interface if needed

const JobCard = ({ job }: { job: any }) => {
  return (
    <Card className="p-5 hover:shadow-lg transition-shadow duration-300 bg-white border border-gray-100 flex flex-col justify-between h-full">
      <div>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900 line-clamp-1" title={job.title}>
              {job.title}
            </h3>
            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
              <Building2 size={14} /> {job.company}
            </p>
          </div>
          <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-md font-medium whitespace-nowrap">
            {job.type}
          </span>
        </div>

        <div className="flex flex-wrap gap-3 mt-4 text-sm text-gray-600">
          <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
            <MapPin size={14} className="text-gray-400" /> {job.location}
          </span>
          <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded">
            <DollarSign size={14} className="text-gray-400" /> ${job.salary?.toLocaleString()}
          </span>
        </div>

        <p className="text-gray-500 text-sm mt-4 line-clamp-2">
            {job.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-400 flex items-center gap-1">
            <Clock size={12} /> Posted recently
        </span>
        <Link href={`/jobs/${job.id}`}>
          <Button variant="default" size="sm" className="bg-black hover:bg-gray-800 text-white">
            View Details
          </Button>
        </Link>
      </div>
    </Card>
  );
};

export default JobCard;