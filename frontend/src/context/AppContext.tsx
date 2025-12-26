"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import Cookies from "js-cookie";

// --- CONFIGURATION ---
// We use the ports we defined in the backend services
export const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL || "http://localhost:3001/api/auth";
export const JOB_URL = process.env.NEXT_PUBLIC_JOB_URL || "http://localhost:3002/api/job";
export const USER_URL = process.env.NEXT_PUBLIC_USER_URL || "http://localhost:3003/api/user";
export const auth_service = "http://localhost:3001";
// --- TYPES ---
// Defining them here ensures we don't depend on external type files that might be outdated
export interface User {
  id: number;
  name: string;
  email: string;
  role: "jobseeker" | "recruiter";
  bio?: string;
  skills?: string[];
  resume_link?: string;
}

interface AppContextType {
  user: User | null;
  loading: boolean;
  btnLoading: boolean;
  isAuth: boolean;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setIsAuth: React.Dispatch<React.SetStateAction<boolean>>;
  logoutUser: () => void;
  updateUserProfile: (data: Partial<User>) => Promise<void>;
  applyJob: (jobId: number, resumeLink: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);
  const router = useRouter();

  // 1. Check Auth & Load User on Mount
  useEffect(() => {
    const token = Cookies.get("token") || localStorage.getItem("token");
    if (token) {
      fetchUser(token);
    } else {
      setLoading(false);
    }
  }, []);

  async function fetchUser(token: string) {
    try {
      // Hit User Service to get profile
      const { data } = await axios.get(`${USER_URL}/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(data.user);
      setIsAuth(true);
    } catch (error) {
      console.error("Auth Check Failed:", error);
      logoutUser();
    } finally {
      setLoading(false);
    }
  }

  // 2. Logout Function
  const logoutUser = () => {
    Cookies.remove("token");
    localStorage.removeItem("token");
    setUser(null);
    setIsAuth(false);
    toast.success("Logged out");
    router.push("/login");
  };

  // 3. Update Profile (Bio, Skills, Resume Link all in one)
  const updateUserProfile = async (updateData: Partial<User>) => {
    setBtnLoading(true);
    const token = Cookies.get("token");
    try {
      const { data } = await axios.put(`${USER_URL}/profile`, updateData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(data.user);
      toast.success("Profile Updated!");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setBtnLoading(false);
    }
  };

  // 4. Apply to Job (Hits Job Service now!)
  const applyJob = async (jobId: number, resumeLink: string) => {
    setBtnLoading(true);
    const token = Cookies.get("token");
    try {
      await axios.post(
        `${JOB_URL}/${jobId}/apply`,
        { resumeLink },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Applied Successfully! (Recruiter notified via Kafka)");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to apply");
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        loading,
        btnLoading,
        isAuth,
        setUser,
        setIsAuth,
        logoutUser,
        updateUserProfile,
        applyJob,
      }}
    >
      {children}
      <Toaster />
    </AppContext.Provider>
  );
};

// --- EXPORTED HOOK (Matches your existing code) ---
export const useAppData = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppData must be used within AppProvider");
  }
  return context;
};