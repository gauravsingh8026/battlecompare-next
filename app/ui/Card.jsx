
import Image from "next/image";
// import { Suspense } from "react";
import { useEffect, useRef } from "react";
// import { CountUp } from "countup.js";
import CountUp from 'react-countup';
export default function Card({ company, known, handleHigherClick, handleLowerClick, className, second = false }) {
    // const priceRef = useRef(null);
    // useEffect(() => {
    //     if (second && known && priceRef.current) {
    //         const countUp = new CountUp(priceRef.current, company.price, { startVal: 0, duration: 1 });
    //         if (!countUp.error) {
    //             countUp.start();
    //         } else {
    //             console.error(countUp.error);
    //         }
    //     }
    // }, [known, company.price]);
    return (<div className={` ${known ? 'theme-bg' : 'theme-secondary-bg'}  p-8  shadow-md h-full w-full text-center flex flex-col items-center justify-center sm:justify-start ${className}`} >

        {/* Centered Logo */}
        <div className=" logo-container ">

            <Image
                src={company.image}
                alt="Logo"
                width={100}
                height={100}
                className="w-16 h-16 sm:w-32 sm:h-32 logo"

            />


        </div>

        {/* Content */}
        <div className="mt-4">
            <h2 className="text-base sm:text-2xl font-bold primary-text">{company.companyName}</h2>
            <p className="primary-text font-semibold text-base sm:text-2xl">{company.industry}</p>
            <p className="primary-text text-base">{company.country}</p>
            {(known || process.env.NODE_ENV === 'development') && <p className=" text-2xl sm:text-3xl font-bold primary-text mt-2 sm:mt-4">Price: ${second ? <span><CountUp decimals={2} duration={1} end={company.price} /></span> : <span>{(company.price).toFixed(2)}</span>}</p>}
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
    </div>);
}