"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {

  const router = useRouter();

  const { token, logout } = useAuth();

  const handleLogout = () => {

    logout();

    router.push("/login");

  };

  return (

    <nav className="bg-blue-600 text-white">

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        <div className="flex gap-6">

          <Link href="/">
            Home
          </Link>

          <Link href="/jobs">
            Jobs
          </Link>

          {token ? (

            <>
              <Link href="/dashboard">
                Dashboard
              </Link>

              <Link href="/applications">
                Applications
              </Link>
            </>

          ) : (

            <>
              <Link href="/login">
                Login
              </Link>

              <Link href="/register">
                Register
              </Link>
            </>

          )}

        </div>

        {token && (

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
          >
            Logout
          </button>

        )}

      </div>

    </nav>

  );

}