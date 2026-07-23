"use client";

import { useEffect, useState } from "react";
import api from "../../lib/api";

export default function JobsPage() {

  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    getJobs();
  }, []);

  const getJobs = async () => {

    try {

      const response = await api.get("/jobs");

      setJobs(response.data);

    } catch (error) {

      console.log(error);

    }

  };


  const applyJob = async (jobId) => {

    try {

      const token = localStorage.getItem("token");

      await api.post(
        `/applications/${jobId}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Application submitted successfully!");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Application failed"
      );

    }

  };


  return (

    <main className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-5xl mx-auto px-4">

        <h1 className="text-4xl font-bold text-center text-blue-600 mb-10">
          Available Jobs
        </h1>

        {jobs.length === 0 ? (

          <p className="text-center text-gray-500">
            No jobs available
          </p>

        ) : (

          jobs.map((job) => (

            <div
              key={job.id}
              className="bg-white rounded-xl shadow-md p-6 mb-6"
            >

              <h2 className="text-2xl font-bold mb-2">
                {job.title}
              </h2>

              <p className="text-gray-700">
                <strong>Company:</strong> {job.company}
              </p>

              <p className="text-gray-700">
                <strong>Location:</strong> {job.location}
              </p>

              <p className="text-gray-700">
                <strong>Salary:</strong> ${job.salary}
              </p>

              <p className="text-gray-600 mt-4">
                {job.description}
              </p>

              <button
                onClick={() => applyJob(job.id)}
                className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
              >
                Apply Now
              </button>

            </div>

          ))

        )}

      </div>

    </main>

  );

}