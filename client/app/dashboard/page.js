"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "../../lib/api";

export default function DashboardPage() {

  const router = useRouter();

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
    }

  }, [router]);

  const [job, setJob] = useState({
    title: "",
    description: "",
    company: "",
    location: "",
    salary: "",
  });

  const createJob = async () => {

    try {

      const token = localStorage.getItem("token");

      await api.post(
        "/jobs",
        job,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Job created successfully!");

      setJob({
        title: "",
        description: "",
        company: "",
        location: "",
        salary: "",
      });

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Failed to create job"
      );

    }

  };

  return (
  <main className="min-h-screen bg-gray-100 py-10">

   <div className="w-full px-8">  

      <div className="bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          Employer Dashboard
        </h1>

        <input
          className="w-full border rounded-lg p-3 mb-4"
          placeholder="Job Title"
          value={job.title}
          onChange={(e) =>
            setJob({
              ...job,
              title: e.target.value,
            })
          }
        />

        <input
          className="w-full border rounded-lg p-3 mb-4"
          placeholder="Company"
          value={job.company}
          onChange={(e) =>
            setJob({
              ...job,
              company: e.target.value,
            })
          }
        />

        <input
          className="w-full border rounded-lg p-3 mb-4"
          placeholder="Location"
          value={job.location}
          onChange={(e) =>
            setJob({
              ...job,
              location: e.target.value,
            })
          }
        />

        <input
          className="w-full border rounded-lg p-3 mb-4"
          placeholder="Salary"
          value={job.salary}
          onChange={(e) =>
            setJob({
              ...job,
              salary: e.target.value,
            })
          }
        />

        <textarea
          rows="5"
          className="w-full border rounded-lg p-3 mb-6"
          placeholder="Job Description"
          value={job.description}
          onChange={(e) =>
            setJob({
              ...job,
              description: e.target.value,
            })
          }
        />

        <button
          onClick={createJob}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
        >
          Create Job
        </button>

      </div>

    </div>

  </main>
); 

}