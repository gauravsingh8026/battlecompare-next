import Image from "next/image";
import CountUp from 'react-countup';
import { formatNumber } from "@/utils/helper";
import { ImNewTab } from "react-icons/im";
// import StockPriceBar from "../../StockPriceBar";
// import PriceBar from "../../PriceBar";
import CompanyLogo from "../../CompanyLogo";
import StockTrendChart from "../../StockTrendChart";
import { useResponsive } from "@/hooks/useResponsive";
export default function Card({ company, known, handleHigherClick, handleLowerClick, className, second = false }) {
    const { longName: name, symbol, regularMarketPrice: price, currencySymbol, marketCap:mktCap } = company.price;
    const { industry, sector,image } = company.assetProfile;
    process.env.NODE_ENV === 'development' && console.log(company);
    const [marketCap, marketCapUnit] = formatNumber(mktCap);
    const { isMobile } = useResponsive();
    return (
        <div className={` ${known ? 'theme-bg sm:pt-8' : 'theme-secondary-bg pt-8'} relative px-8 pb-8 shadow-md h-full w-full text-center flex flex-col items-center justify-center sm:justify-start ${className}`} >

            <CompanyLogo imageUrl={image} companySymbol={symbol} companyName={name} imageWidth={100} imageHeight={100} imageClass="w-14 h-14 sm:w-20 sm:h-20" />

        {/* Content */}
        <div className="mt-4 w-full z-10">
               
                <div>
                    <h2 className="text-base sm:text-2xl font-bold primary-text" title="Name" >{name}</h2>
                    {company.popularBrand &&
                        <div className="my-2 flex items-center gap-2 justify-center">
                            <span className="text-xs text-foreground"><em>brands</em> :</span>
                            <div className="flex items-center gap-2 justify-center">{company.popularBrand.map((brand, index) => <span key={index} className="text-xs sm:text-sm font-semibold text-onSecondary bg-secondary py-[4px] rounded-md px-2">{brand}</span>)}</div>
                        </div>
                    }
                    <p className="text-foreground  text-xs flex items-center gap-2 justify-center"><em>industry</em> : <span className="primary-text font-semibold text-sm sm:text-base">{industry} </span></p>
                    
                                <p className="text-foreground  text-xs flex items-center gap-2 justify-center"><em>sector</em> : <span className="primary-text font-semibold text-sm sm:text-base">{sector}</span></p>
                    
                              
                    
                                <p className="text-foreground text-xs flex items-center gap-2 justify-center"><em>market cap</em> : <span className="primary-text font-semibold text-lg sm:text-xl">
                    <CountUp duration={1} end={marketCap} />{ marketCapUnit}
                                </span></p>
                    {(known) && (<><p className=" text-2xl sm:text-3xl font-bold primary-text mt-2 sm:mt-4">Price: {currencySymbol}{second ? <span><CountUp decimals={2} duration={1} end={price} /></span> : <span>{(price).toFixed(2)}</span>}</p>
                    
                        {/* <div className="mt-2">
                            <StockPriceBar low={company.price.regularMarketDayLow} open={company.price.regularMarketOpen} current={company.price.regularMarketPrice} high={company.price.regularMarketDayHigh} date={company.price.regularMarketTime} />
                        </div> */}
                       
                    </>)}
                </div>
        </div>

        {/* Buttons */}
        {!known && <div className="mt-4 flex  gap-2 sm:gap-4 justify-around z-10">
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
     
            {isMobile || <div className={`absolute bottom-0 w-full p-2 sm:p-4 flex justify-between items-center z-10`}>
                <p className="text-xs text-foreground" title="symbol">{ symbol}</p>
                <p className="text-xs text-foreground" title="company website">
                    <a href={`${company.assetProfile.website}`} target="_blank" className="flex items-center gap-2">{company.assetProfile.website} <ImNewTab /></ a>
                </p>
            </div>}
            {known && !isMobile && <StockTrendChart symbol={symbol} />}
    </div>);
}