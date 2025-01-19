import Link from "next/link";

import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="h-full flex items-center justify-center bg-gradient-to-br from-primary to-secondary">
      <div className="h-full w-full text-center text-onPrimary px-8 py-4 rounded-lg backdrop-blur-lg bg-white/10 flex flex-col items-center justify-between">
        <div>
            <h1 className="text-8xl font-bold mb-4">404</h1>
            <p className="text-2xl">Oops! Page not found</p>
        </div>
        <div className="">
          <svg
            className="w-52 h-52 mx-auto"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFFFFF"
              d="M43.2,-68.1C57.2,-61.9,70.7,-52.4,78.9,-39.4C87.1,-26.4,89.9,-9.8,87.7,5.8C85.4,21.5,78,36.2,67.7,48.2C57.3,60.2,44,69.5,29.3,74.8C14.6,80.1,-1.5,81.3,-16.9,77.8C-32.3,74.2,-47,65.8,-58.7,54.3C-70.4,42.8,-79.1,28.1,-83.2,11.8C-87.3,-4.6,-86.8,-22.6,-79.6,-37.1C-72.3,-51.6,-58.3,-62.6,-43.7,-68.5C-29.1,-74.3,-14.6,-75,0.5,-75.8C15.5,-76.6,31.1,-77.5,43.2,-68.1Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>
        <div className="flex flex-col items-center">
            <p className="text-xl mb-2">
              The page you are looking for might have been removed or is temporarily
              unavailable.
            </p>
            <Link href="/" className="text-center">
              <button
            
                className="theme-btn-primary flex flex-row items-center justify-center  px-4 py-2 rounded-md"
              >
                <Home className="mr-2 h-5 w-5" /> <span className="block">Go back home</span>
              </button>
            </Link>
        </div>
      </div>
    </div>
  );
}
