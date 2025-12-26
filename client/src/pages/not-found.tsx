import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#000A19] text-white">
      <div className="flex flex-col items-center gap-6 text-center px-4">
        <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center text-red-500">
          <AlertTriangle className="w-12 h-12" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold">404 Page Not Found</h1>
        <p className="text-white/60 max-w-md text-lg">
          The page you are looking for doesn't exist or has been moved.
        </p>

        <Link href="/">
          <Button variant="primary" size="lg">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
