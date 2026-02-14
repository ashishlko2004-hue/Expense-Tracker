import { Trash2, Edit2, ShoppingCart, Coffee, Car, Home, Film, HeartPulse, HelpCircle, Briefcase, TrendingUp, Gift, DollarSign } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const getCategoryIcon = (category, type) => {
    if (type === 'income') {
        switch (category) {
            case 'Salary': return <DollarSign className="h-5 w-5 text-green-600" />;
            case 'Freelance': return <Briefcase className="h-5 w-5 text-blue-600" />;
            case 'Investments': return <TrendingUp className="h-5 w-5 text-purple-600" />;
            case 'Gift': return <Gift className="h-5 w-5 text-pink-500" />;
            default: return <DollarSign className="h-5 w-5 text-green-600" />;
        }
    }

    switch (category) {
        case 'Food': return <Coffee className="h-5 w-5 text-orange-500" />;
        case 'Shopping': return <ShoppingCart className="h-5 w-5 text-blue-500" />;
        case 'Transport': return <Car className="h-5 w-5 text-green-500" />;
        case 'Utilities': return <Home className="h-5 w-5 text-yellow-500" />;
        case 'Entertainment': return <Film className="h-5 w-5 text-purple-500" />;
        case 'Health': return <HeartPulse className="h-5 w-5 text-red-500" />;
        case 'Education': return <Briefcase className="h-5 w-5 text-indigo-500" />;
        default: return <HelpCircle className="h-5 w-5 text-gray-500" />;
    }
};

export function TransactionList({ transactions, onDeleteTransaction, onEditTransaction }) {
    if (transactions.length === 0) {
        return (
            <Card className="h-full flex flex-col items-center justify-center p-12 text-center text-gray-500 border-dashed">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mb-4 rounded-full bg-gray-50 p-6 dark:bg-gray-800/50"
                >
                    <ShoppingCart className="h-10 w-10 text-gray-300 dark:text-gray-600" />
                </motion.div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">No transactions yet</h3>
                <p className="mt-1 text-sm">Start by adding your first income or expense.</p>
            </Card>
        );
    }

    return (
        <Card className="h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>History</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto pr-2 custom-scrollbar">
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {transactions.map((t) => (
                            <motion.div
                                key={t.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                                className="group flex items-center justify-between rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-all hover:shadow-md hover:border-gray-200 dark:border-gray-800 dark:bg-gray-950/40 dark:hover:border-gray-700"
                            >
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors",
                                        t.type === 'income' ? "bg-green-50 dark:bg-green-900/20" : "bg-red-50 dark:bg-red-900/20"
                                    )}>
                                        {getCategoryIcon(t.category, t.type)}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900 dark:text-gray-100">{t.title}</p>
                                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                                            <span className={cn(
                                                "px-1.5 py-0.5 rounded-md font-medium text-[10px] uppercase tracking-wide",
                                                t.type === 'income' ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                                            )}>
                                                {t.type || 'Expense'}
                                            </span>
                                            <span>•</span>
                                            <span>{new Date(t.date).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className={cn(
                                        "font-bold text-lg",
                                        t.type === 'income' ? "text-green-600 dark:text-green-400" : "text-gray-900 dark:text-gray-100"
                                    )}>
                                        {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                                    </span>
                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => onEditTransaction(t)}
                                            className="rounded-lg p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-500 transition-colors dark:hover:bg-blue-900/20"
                                            aria-label="Edit"
                                        >
                                            <Edit2 className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => onDeleteTransaction(t.id)}
                                            className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors dark:hover:bg-red-900/20"
                                            aria-label="Delete"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
