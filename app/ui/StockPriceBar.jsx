import React from "react";

const StockPriceBar = ({ low, open, current, high, date }) => {
    const getPercentage = (value) => {
        return ((value - low) / (high - low)) * 100;
    };
    const percentage = Math.round(((current - low) / (high - low)) * 100);
    const gradient = `from-${percentage}%`;
    return (
        <div className="w-full p-4">
            <div className="text-center text-xs mb-0"><em>data as of</em> : <strong>{new Date(date).toLocaleString()}</strong></div>
            <div className="relative w-full h-2 bg-gray-300 rounded-full">
                {/* Low to High Bar */}
                <div className={`absolute top-0 left-0 h-2 bg-gradient-to-r ${gradient} from-secondary to-primary rounded-full`}
                    style={{ width: "100%" }}></div>

                {/* Opening Price Marker */}
                <div
                    className="absolute top-0 h-2 w-1 bg-onSecondary"
                    style={{ left: `${getPercentage(open)}%` }}
                    title={`Open: ₹${open}`}
                ></div>

                {/* Current Price Marker */}
                {/* <div
                    className="absolute top-0 h-3 w-2 bg-red-600 rounded-full"
                    style={{ left: `${getPercentage(current)}%` }}
                    title={`Current: ₹${current}`}
                ></div> */}
            </div>
            {/* Labels */}
            <div className="flex justify-between text-xs mt-2">
                <span><em>day low</em> : <strong>₹{low}</strong></span>
                <span><em>open</em> : <strong>₹{open}</strong></span>
                <span><em>day high</em> : <strong>₹{high}</strong></span>
            </div>
        </div>
    );
};

export default StockPriceBar;
