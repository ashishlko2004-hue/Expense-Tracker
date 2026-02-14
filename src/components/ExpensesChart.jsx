import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { cn } from '../lib/utils';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';

export function ExpensesChart({ transactions }) {
    const [chartType, setChartType] = useState('bar');

    // Filter only expenses for the charts
    const expenseTransactions = transactions.filter(t => t.type === 'expense' || !t.type);

    // Aggregate expenses by category
    const data = expenseTransactions.reduce((acc, expense) => {
        const existing = acc.find(item => item.category === expense.category);
        if (existing) {
            existing.amount += expense.amount;
        } else {
            acc.push({ category: expense.category, amount: expense.amount });
        }
        return acc;
    }, []);

    // Sort by amount descending
    data.sort((a, b) => b.amount - a.amount);

    const COLORS = {
        'Food': '#f97316',
        'Transport': '#22c55e',
        'Utilities': '#eab308',
        'Entertainment': '#a855f7',
        'Health': '#ef4444',
        'Shopping': '#3b82f6',
        'Education': '#6366f1',
        'Other': '#6b7280'
    };

    const RADIAN = Math.PI / 180;
    const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        return percent > 0.05 ? (
            <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        ) : null;
    };

    return (
        <Card className="h-full min-h-[400px] flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle>Expense Analysis</CardTitle>
                <div className="flex gap-1 bg-gray-100 p-1 rounded-lg dark:bg-gray-800">
                    <button
                        onClick={() => setChartType('bar')}
                        className={cn(
                            "p-1.5 rounded-md transition-all",
                            chartType === 'bar'
                                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
                                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        )}
                        title="Bar Chart"
                    >
                        <BarChart3 className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => setChartType('pie')}
                        className={cn(
                            "p-1.5 rounded-md transition-all",
                            chartType === 'pie'
                                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-700 dark:text-white"
                                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                        )}
                        title="Pie Chart"
                    >
                        <PieChartIcon className="h-4 w-4" />
                    </button>
                </div>
            </CardHeader>
            <CardContent className="flex-1 min-h-0">
                {data.length === 0 ? (
                    <div className="h-full flex items-center justify-center text-gray-400">
                        No expenses to visualize
                    </div>
                ) : (
                    <div className="h-full w-full min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            {chartType === 'bar' ? (
                                <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} opacity={0.3} />
                                    <XAxis type="number" hide />
                                    <YAxis
                                        dataKey="category"
                                        type="category"
                                        tick={{ fontSize: 12, fill: '#6b7280' }}
                                        width={90}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <Tooltip
                                        cursor={{ fill: 'transparent' }}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Bar dataKey="amount" radius={[0, 4, 4, 0]} barSize={32}>
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[entry.category] || '#6b7280'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            ) : (
                                <PieChart>
                                    <Pie
                                        data={data}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={renderCustomizedLabel}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="amount"
                                    >
                                        {data.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[entry.category] || '#6b7280'} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                </PieChart>
                            )}
                        </ResponsiveContainer>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
