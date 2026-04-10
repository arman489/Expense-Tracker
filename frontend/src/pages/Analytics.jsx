import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    PointElement,
    LineElement
} from 'chart.js';
import { Pie, Bar, Line } from 'react-chartjs-2';
import { useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-hot-toast';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    PointElement,
    LineElement
);

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/transactions/stats');
                setData(data);
            } catch (error) {
                toast.error('Failed to load analytics');
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="text-center p-20">Loading charts...</div>;

    const pieData = {
        labels: data?.categories.map(c => c._id),
        datasets: [{
            data: data?.categories.map(c => c.total),
            backgroundColor: [
                '#0ea5e9', '#ec4899', '#f59e0b', '#10b981', '#6366f1', '#8b5cf6', '#f43f5e'
            ],
            borderWidth: 0,
        }]
    };

    const monthlyLabels = [...new Set(data?.monthly.map(m => `${m._id.month}/${m._id.year}`))].reverse();
    const incomeData = monthlyLabels.map(label => {
        const found = data?.monthly.find(m => `${m._id.month}/${m._id.year}` === label && m._id.type === 'income');
        return found ? found.total : 0;
    });
    const expenseData = monthlyLabels.map(label => {
        const found = data?.monthly.find(m => `${m._id.month}/${m._id.year}` === label && m._id.type === 'expense');
        return found ? found.total : 0;
    });

    const barData = {
        labels: monthlyLabels,
        datasets: [
            {
                label: 'Income',
                data: incomeData,
                backgroundColor: '#10b981',
                borderRadius: 8,
            },
            {
                label: 'Expense',
                data: expenseData,
                backgroundColor: '#ef4444',
                borderRadius: 8,
            }
        ]
    };

    return (
        <div className="space-y-8 pb-12">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">Financial Analytics</h2>
                <p className="text-gray-500 text-sm">Visual breakdown of your financial habits</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Expense Distribution</h3>
                    <div className="h-64 flex justify-center">
                        <Pie data={pieData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Income vs Expenses</h3>
                    <div className="h-64">
                        <Bar data={barData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Financial Trends</h3>
                    <div className="h-80">
                        <Line
                            data={{
                                labels: monthlyLabels,
                                datasets: [{
                                    label: 'Net Balance',
                                    data: incomeData.map((inc, i) => inc - expenseData[i]),
                                    borderColor: '#0ea5e9',
                                    tension: 0.4,
                                    fill: true,
                                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                                }]
                            }}
                            options={{ maintainAspectRatio: false }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
