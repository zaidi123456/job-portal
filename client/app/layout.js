import Navbar from "../components/Navbar";
import { AuthProvider } from "../context/AuthContext";
import "./globals.css";

export const metadata = {
  title: "Job Portal",
  description: "Job Portal Application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>

        <AuthProvider>

          <Navbar />

          {children}

        </AuthProvider>

      </body>
    </html>
  );
}