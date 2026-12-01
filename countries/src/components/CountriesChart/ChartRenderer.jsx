import {
    ResponsiveContainer,
    BarChart,
    Bar,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts';

const ChartRenderer = ({ data, type = 'bar', theme = 'light' }) => {
    const axisColor = theme === 'dark' ? '#e0e0e0' : '#22242d';
    const gridColor = theme === 'dark' ? '#333333' : '#e7e6e2';
    const accentColor = theme === 'dark' ? '#8c89f5' : '#5553ad';
    const tooltipStyle = {
        backgroundColor: theme === 'dark' ? '#1e1e1e' : '#fffefb',
        border: `1px solid ${gridColor}`,
        color: axisColor
    };

    const ChartComponent = type === 'line' ? LineChart : BarChart;

    return (
        <ResponsiveContainer width="100%" height={300}>
            <ChartComponent data={data} margin={{ top: 10, right: 20, left: 20, bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                    dataKey="name"
                    stroke={axisColor}
                    angle={-20}
                    textAnchor="end"
                    interval={0}
                    tick={{ fontSize: 12 }}
                />
                <YAxis
                    stroke={axisColor}
                    tickFormatter={(val) => `${(val / 1000).toFixed(0)}k`}
                />
                <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value) => [`${Number(value).toLocaleString()} km²`, 'Area']}
                />
                {type === 'line' ? (
                    <Line
                        type="monotone"
                        dataKey="area"
                        stroke={accentColor}
                        strokeWidth={3}
                        dot={{ r: 4, fill: accentColor }}
                    />
                ) : (
                    <Bar dataKey="area" fill={accentColor} radius={[6, 6, 0, 0]} />
                )}
            </ChartComponent>
        </ResponsiveContainer>
    );
};

export default ChartRenderer;