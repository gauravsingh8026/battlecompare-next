import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchWeeklyData } from '../services/api';

const StockTrendChart = ({ symbol }) => {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
           
            const result = await fetchWeeklyData(symbol);
            // Format data for Recharts
            const formattedData = result.map(item => ({
                date: new Date(item.date).toLocaleDateString(),
                close: item.close
            }));
            setData(formattedData);
        };

        fetchData();
    }, [symbol]);

    return (
        <div className="p-4 bg-white rounded-2xl shadow-md">
            <h2 className="text-xl font-bold mb-4">Weekly Trend for {symbol.toUpperCase()}</h2>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="close" stroke={data[0]?.close < data[data.length - 1]?.close ? "#4CAF50" : "#F44336"} strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default StockTrendChart;
