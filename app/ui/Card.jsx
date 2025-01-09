
import Image from "next/image";
import { Suspense } from "react";

export default function Card({ company, known, handleHigherClick, handleLowerClick }) {
    return <Suspense fallback={<div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>}>
        <div className={`relative  ${known ? 'theme-bg' : 'theme-secondary-bg'}  p-4  shadow-md w-full text-center flex flex-col items-center justify-center`} >
        {/* Centered Logo */}
        <div className=" logo-container absolute top-[10px] left-1/2 transform -translate-x-1/2">

            <Image
                src={company.image}
                alt="Logo"
                width={100}
                height={100}
                className="w-16 h-16 sm:w-32 sm:h-32 logo"

            />

            {/* <img
                src={company.image}
                alt="Logo"
                className="w-20 h-20 sm:w-32 sm:h-32"
            /> */}
        </div>

        {/* Content */}
        <div className="mt-20">
            <h2 className="text-base sm:text-2xl font-bold primary-text">{company.companyName}</h2>
            <p className="primary-text font-semibold text-base sm:text-2xl">{company.industry}</p>
                <p className="primary-text text-base">{company.country}</p>
                {(known || process.env.NODE_ENV === 'development') && <p className=" text-2xl sm:text-3xl font-bold primary-text mt-2 sm:mt-4">Current Price: ${company.price.toFixed(2)}</p>}
        </div>

        {/* Buttons */}
        {!known && <div className="mt-4 flex  gap-2 sm:gap-4 justify-around">
            <button
                onClick={handleHigherClick}
                    className="px-3 py-1 sm:px-4 sm:py-2 theme-btn-game rounded"
            >
                Higher
            </button>
            <button
                onClick={handleLowerClick}
                    className="px-3 py-1 sm:px-4 sm:py-2 theme-btn-game rounded "
            >
                Lower
            </button>
        </div>}
    </div>  </Suspense >
}