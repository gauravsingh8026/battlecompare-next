import Image from "next/image";
import CountUp from 'react-countup';
import { formatNumber } from "@/app/utils/helper";
export default function Card({ company, known, handleHigherClick, handleLowerClick, className, second = false }) {
    const { longName: name, symbol, regularMarketPrice: price, currencySymbol, marketCap:mktCap } = company.price;
    const { industry, sector } = company.assetProfile;
    process.env.NODE_ENV === 'development' && console.log(company);
    const [marketCap,marketCapUnit] = formatNumber(mktCap);
    return (<div className={` ${known ? 'theme-bg' : 'theme-secondary-bg'}  p-8  shadow-md h-full w-full text-center flex flex-col items-center justify-center sm:justify-start ${className}`} >

        {/* Centered Logo */}
        {/* <div className=" logo-container ">

            <Image
                src={company.image}
                alt="Logo"
                width={100}
                height={100}
                className="w-16 h-16 sm:w-32 sm:h-32 logo"

            />


        </div> */}

        {/* Content */}
        <div className="mt-4">
            
            <h2 className="text-base sm:text-2xl font-bold primary-text" title="Name (Symbol)" >{name} (<span title="Symbol">{symbol}</span>)</h2>
            <p className="text-secondary  text-sm flex items-center gap-2 justify-center">industry : <span className="primary-text font-semibold text-base sm:text-2xl">{industry}</span></p>

            <p className="text-secondary  text-sm flex items-center gap-2 justify-center">sector : <span className="primary-text font-semibold text-base sm:text-2xl">{sector}</span></p>

          

            <p className="text-secondary text-sm flex items-center gap-2 justify-center">market cap : <span className="primary-text font-semibold text-base sm:text-2xl">
                <CountUp duration={1} end={marketCap} />{ marketCapUnit}
            </span></p>
            {(known) && <p className=" text-2xl sm:text-3xl font-bold primary-text mt-2 sm:mt-4">Price: { currencySymbol}{second ? <span><CountUp decimals={2} duration={1} end={price} /></span> : <span>{(price).toFixed(2)}</span>}</p>}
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
        <div className="mt-4 flex  gap-2 sm:gap-4 justify-around">
            {company.popularBrand && <h1 className="text-xl sm:text-3xl font-bold primary-text">{company.popularBrand.join(', ')}</h1>}
            </div>
    </div>);
}