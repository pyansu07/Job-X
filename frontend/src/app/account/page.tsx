"use client";
import Loading from "@/components/loading";
import { useAppData } from "@/context/AppContext";
import React, { useEffect } from "react";
import Info from "./components/info";
import Skills from "./components/skills";
import Company from "./components/company"; // <--- UNCOMMENTED
import { useRouter } from "next/navigation";
import AppliedJobs from "./components/appliedJobs";

const AccountPage = () => {
  const { isAuth, user, loading, applications } = useAppData();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isAuth) {
      router.push("/login");
    }
  }, [isAuth, router, loading]);

  if (loading) return <Loading />;

  return (
    <>
      {user && (
        <div className="w-[90%] md:w-[60%] m-auto py-10">
          {/* 1. Basic Profile Info (Name, Email, etc.) */}
          <Info user={user} isYourAccount={true} />

          {/* 2. IF JOB SEEKER: Show Skills & Applied Jobs */}
          {user.role === "jobseeker" && (
            <>
              <Skills user={user} isYourAccount={true} />
              <AppliedJobs applications={applications} />
            </>
          )}

          {/* 3. IF RECRUITER: Show Company/Job Dashboard */}
          {user.role === "recruiter" && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Company />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default AccountPage;