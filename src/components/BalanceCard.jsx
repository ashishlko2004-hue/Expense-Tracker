import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { Card, CardContent } from './ui/Card';

export function BalanceCard({ transactions }) {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

    const expenses = transactions
        .filter(t => t.type === 'expense' || !t.type) // Handle legacy data as expense
        .reduce((sum, t) => sum + t.amount, 0);

    const total = income - expenses;
    const savingsRate = income > 0 ? ((total / income) * 100) : 0;

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Total Balance */}
            <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white border-0 md:col-span-2 lg:col-span-4 shadow-lg overflow-hidden relative">
                <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                <CardContent className="flex flex-col md:flex-row items-center justify-between p-8 relative z-10">
                    <div>
                        <p className="text-gray-400 font-medium mb-1">Net Balance</p>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">${total.toFixed(2)}</h2>
                    </div>
                    <div className="mt-4 md:mt-0 h-16 w-16 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md shadow-inner border border-white/10">
                        <Wallet className="h-8 w-8 text-white" />
                    </div>
                </CardContent>
            </Card>

            {/* Income */}
            <Card className="border-l-4 border-l-green-500 overflow-hidden">
                <CardContent className="p-5 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center shrink-0">
                        <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Income</p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">+${income.toFixed(2)}</p>
                    </div>
                </CardContent>
            </Card>

            {/* Expense */}
            <Card className="border-l-4 border-l-red-500 overflow-hidden">
                <CardContent className="p-5 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center shrink-0">
                        <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Expenses</p>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">-${expenses.toFixed(2)}</p>
                    </div>
                </CardContent>
            </Card>

            {/* Savings Rate (Visible if there is income) */}
            <Card className="border-l-4 border-l-blue-500 overflow-hidden md:col-span-2 lg:col-span-2">
                <CardContent className="p-5 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0">
                        <PiggyBank className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold tracking-wider">Savings Rate</p>
                        <div className="flex items-baseline gap-2">
                            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                {savingsRate > 0 ? savingsRate.toFixed(1) : '0'}%
                            </p>
                            <span className="text-xs text-gray-400">of total income</span>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
