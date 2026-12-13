import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Text } from 'recharts';
import { fetchWeeklyData } from '../../services/api';
import { useTheme } from 'next-themes';

const StockTrendChart = ({ symbol }) => {
    const [data, setData] = useState([]);
    const [chartTextColor, setChartTextColor] = useState('white');
    const { theme } = useTheme();
    useEffect(() => {
        setChartTextColor(theme?.startsWith('dark') ? 'white' : 'black');
    }, [theme]);
    useEffect(() => {
        let active = true;
        setData([]);
        const fetchData = async () => {
            const result = await fetchWeeklyData(symbol).catch(() => []);
            if (!active || !Array.isArray(result)) return;
            // Format data for Recharts
            const formattedData = result.map(item => ({
                date: new Date(item.date).toLocaleDateString(),
                close: item.close
            }));
            setData(formattedData);
        };

        fetchData();
        return () => { active = false; };
    }, [symbol]);

    if (!data.length) return null;
    return (
        <div className="p-4 rounded-2xl shadow-md absolute top-0 left-0 w-full h-full">
            
            <ResponsiveContainer width="90%" height="90%" >
                <LineChart data={data} desc={`Weekly trend for ${symbol}`}>
                    <XAxis dataKey="date" tick={{fill:chartTextColor} } />
                    <YAxis tick={ {fill:chartTextColor}} />
                    <Tooltip />
                    <Line type="monotone" dataKey="close" stroke={data[0]?.close < data[data.length - 1]?.close ? "#4CAF50" : "#F44336"} strokeWidth={2} />
                    <Text fill='#4CAF50' />
                    
                </LineChart>
            </ResponsiveContainer>
            <h2 className="text-xs">Weekly Trend for {symbol.toUpperCase()}</h2>
        </div>
    );
};

export default StockTrendChart;
