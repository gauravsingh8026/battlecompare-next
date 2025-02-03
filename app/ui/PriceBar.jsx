
const PriceBar = ({
    date,
    lowPrice,
    highPrice,
    openPrice,
    width = 60,
    height = 200,
}) => {
    const barWidth = 10
    const priceRange = highPrice - lowPrice
    const openPricePosition = ((openPrice - lowPrice) / priceRange) * height

    return (
        <div className="flex flex-col items-center">
            <svg width={width} height={height} className="overflow-visible">
                <line
                    x1={width / 2}
                    y1={0}
                    x2={width / 2}
                    y2={height}
                    stroke="black"
                    strokeWidth={barWidth}
                    className="text-gray-300"
                />
                <line
                    x1={width / 2 - 15}
                    y1={height - openPricePosition}
                    x2={width / 2 + 15}
                    y2={height - openPricePosition}
                    stroke="black"
                    strokeWidth={2}
                    className="text-blue-500"
                />
                <text x={width + 5} y={5} fontSize="12" textAnchor="start" className="fill-gray-700">
                    ${highPrice.toFixed(2)}
                </text>
                <text x={width + 5} y={height} fontSize="12" textAnchor="start" className="fill-gray-700">
                    ${lowPrice.toFixed(2)}
                </text>
                <text x={width / 2} y={height + 20} fontSize="12" textAnchor="middle" className="fill-gray-700">
                    {date}
                </text>
            </svg>
        </div>
    )
}

export default PriceBar

