import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">

      <section className="max-w-5xl mx-auto px-6 py-20 text-center">

        <h1 className="text-5xl font-bold text-blue-600 mb-6">
          Job Portal
        </h1>

        <p className="text-xl text-gray-600 mb-10">
          Find your dream job or hire the perfect candidate.
        </p>

        <div className="flex justify-center gap-4">

          <Link
            href="/jobs"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Browse Jobs
          </Link>

          <Link
            href="/register"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Register
          </Link>

        </div>

      </section>

    </main>
  );
}