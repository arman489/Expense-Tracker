import { useState, useEffect } from 'react';
import { GiWallet } from "react-icons/gi";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaArrowTrendDown } from "react-icons/fa6";



import {
    ArrowUpCircle,
    ArrowDownCircle,
    Wallet,
    Calendar,
    ChevronRight,
    TrendingUp,
    CreditCard
} from 'lucide-react';
import api from '../services/api';
import { toast } from 'react-hot-toast';

const StatCard = ({ title, amount, icon, color, trend }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
        <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
                {icon}
            </div>
            {trend && (
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {trend > 0 ? '+' : ''}{trend}%
                </span>
            )}
        </div>
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h3>
        <p className="text-2xl font-bold text-gray-900 mt-1">Rs.{amount.toLocaleString()}</p>
    </div>
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, transRes] = await Promise.all([
                    api.get('/transactions/stats'),
                    api.get('/transactions?limit=5')
                ]);
                setStats(statsRes.data);
                setRecentTransactions(transRes.data.data.slice(0, 5));
            } catch (error) {
                toast.error('Failed to fetch dashboard data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return <div className="animate-pulse space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>)}
            </div>
            <div className="h-96 bg-gray-200 rounded-2xl"></div>
        </div>;
    }





    const totals = stats?.summary.reduce((acc, curr) => {
        acc[curr._id] = curr.total;
        return acc;
    }, { income: 0, expense: 0 }) || { income: 0, expense: 0 };

    const balance = totals.income - totals.expense;

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Total Balance"
                    amount={balance}
                    icon={<GiWallet size={30} />}
                    color="bg-primary-100"
                />
                <StatCard
                    title="Total Income"
                    amount={totals.income}
                    icon={<FaArrowTrendUp size={30}/>}
                    color="bg-green-100"
                    trend={12}
                />
                <StatCard
                    title="Total Expense"
                    amount={totals.expense}
                    icon={<FaArrowTrendDown size={30} />}
                    color="bg-red-100"
                    trend={-5}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Transactions */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-800">Recent Transactions</h3>
                        <button className="text-primary-600 font-medium text-sm hover:underline">View All</button>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {recentTransactions.map((t) => (
                            <div key={t._id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                    <div className={`p-3 rounded-full ${t.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                        {t.type === 'income' ? <TrendingUp size={20} /> : <CreditCard size={20} />}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-800">{t.category}</p>
                                        <p className="text-xs text-gray-500">{new Date(t.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className={`font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                    {t.type === 'income' ? '+' : '-'}Rs.{t.amount.toLocaleString()}
                                </div>
                            </div>
                        ))}
                        {recentTransactions.length === 0 && (
                            <div className="p-8 text-center text-gray-500">No transactions found</div>
                        )}
                    </div>
                </div>

                
                <div className="bg-primary-900 rounded-3xl p-8 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-4">Financial Insight</h3>
                        <p className="text-primary-100 mb-6 leading-relaxed">
                            Monitor your income and expenses in real time to stay ahead of your goals and maintain a healthy financial balance.
                        </p>
                        <div className="bg-blue bg-opacity-10 backdrop-blur-md p-4 rounded-xl inline-flex items-center space-x-3">
                            <Calendar className="text-primary-300" />
                            <span>Next Budget Review: March 1st</span>
                        </div>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                    <div className="absolute -top-10 -left-10 w-48 h-48 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
