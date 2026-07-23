"use client";

import { useEffect, useState } from "react";
import api from "../../lib/api";


export default function ApplicationsPage() {

  const [applications, setApplications] = useState([]);


  const getApplications = async () => {

    try {

      const token = localStorage.getItem("token");


      const response = await api.get(
        "/applications",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );


      setApplications(response.data);


    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to load applications"
      );

    }

  };


  useEffect(() => {

    getApplications();

  }, []);



  return (

    <div>

      <h1>
        Applications
      </h1>


      {
        applications.length === 0 ? (

          <p>
            No applications found
          </p>

        ) : (

          applications.map((app) => (

            <div key={app.id}>

              <h2>
                {app.job.title}
              </h2>

              <p>
                Company: {app.job.company}
              </p>

              <p>
                Candidate:
                {" "}
                {app.user.name}
              </p>

              <p>
                Email:
                {" "}
                {app.user.email}
              </p>


              <hr />

            </div>

          ))

        )
      }


    </div>

  );
}