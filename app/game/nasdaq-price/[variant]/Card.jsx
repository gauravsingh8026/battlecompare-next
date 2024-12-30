import Loader from "@/app/loader";
import Image from "next/image";
import { Suspense } from "react";

export default function Card({ company, known, handleHigherClick, handleLowerClick }) {
    return <Suspense fallback={<div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>}><div className={`relative bg-gradient-to-b ${known ? 'from-blue-300 to-blue-600' : 'from-fuchsia-300 to-fuchsia-600'}  p-4 rounded shadow-md w-full text-center flex flex-col items-center justify-center`} >
        {/* Centered Logo */}
        <div className="absolute top-[10px] left-1/2 transform -translate-x-1/2">

            <Image
                src={company.image}
                alt="Logo"
                width={100}
                height={100}
                className="w-20 h-20 sm:w-32 sm:h-32"

            />

            {/* <img
                src={company.image}
                alt="Logo"
                className="w-20 h-20 sm:w-32 sm:h-32"
            /> */}
        </div>

        {/* Content */}
        <div className="mt-20">
            <h2 className="text-lg sm:text-2xl font-bold text-white">{company.companyName}</h2>
            <p className="text-white font-semibold text-xl sm:text-2xl">{company.industry}</p>
            <p className="text-gray-200">{company.country}</p>
            {known && <p className=" text-2xl sm:text-3xl font-bold text-white mt-2 sm:mt-4">Current Price: ${company.price.toFixed(2)}</p>}
        </div>

        {/* Buttons */}
        {!known && <div className="mt-4 flex justify-around">
            <button
                onClick={handleHigherClick}
                className="px-3 py-1 sm:px-4 sm:py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
                Higher
            </button>
            <button
                onClick={handleLowerClick}
                className="px-3 py-1 sm:px-4 sm:py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
                Lower
            </button>
        </div>}
    </div>  </Suspense >
}