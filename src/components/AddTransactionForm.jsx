import { useState, useEffect } from 'react';
import { Plus, Minus, Calculator, Calendar } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { cn } from '../lib/utils';

export function AddTransactionForm({ onAddTransaction, editData, onUpdateTransaction, onCancelEdit }) {
    const [type, setType] = useState('expense');
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Food');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    // Load data if editing
    useEffect(() => {
        if (editData) {
            setType(editData.type || 'expense');
            setTitle(editData.title);
            setAmount(editData.amount.toString());
            setCategory(editData.category);
            setDate(editData.date);
        }
    }, [editData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title || !amount) return;

        const transaction = {
            id: editData ? editData.id : crypto.randomUUID(),
            type,
            title,
            amount: parseFloat(amount),
            category,
            date,
        };

        if (editData) {
            onUpdateTransaction(transaction);
        } else {
            onAddTransaction(transaction);
        }

        // Reset form unless editing (in which case parent handles close)
        if (!editData) {
            setTitle('');
            setAmount('');
            setCategory('Food');
            setDate(new Date().toISOString().split('T')[0]);
        }
    };

    const incomeCategories = ['Salary', 'Freelance', 'Investments', 'Gift', 'Other'];
    const expenseCategories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Health', 'Shopping', 'Education', 'Other'];

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>{editData ? 'Edit Transaction' : 'Add New Transaction'}</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Type Toggle */}
                    <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 dark:bg-gray-900 rounded-lg">
                        <button
                            type="button"
                            onClick={() => setType('expense')}
                            className={cn(
                                "flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all",
                                type === 'expense'
                                    ? "bg-white dark:bg-gray-800 text-red-600 shadow-sm"
                                    : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                            )}
                        >
                            <Minus className="h-4 w-4" /> Expense
                        </button>
                        <button
                            type="button"
                            onClick={() => setType('income')}
                            className={cn(
                                "flex items-center justify-center gap-2 py-2 rounded-md text-sm font-medium transition-all",
                                type === 'income'
                                    ? "bg-white dark:bg-gray-800 text-green-600 shadow-sm"
                                    : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                            )}
                        >
                            <Plus className="h-4 w-4" /> Income
                        </button>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Details</label>
                        <input
                            type="text"
                            placeholder="Title (e.g. Salary, Grocery)"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-950"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-gray-500 font-bold">$</span>
                                <input
                                    type="number"
                                    placeholder="0.00"
                                    step="0.01"
                                    min="0"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="flex h-10 w-full rounded-md border border-gray-200 bg-white pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-950"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-950"
                            >
                                {(type === 'income' ? incomeCategories : expenseCategories).map(c => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-950"
                            required
                        />
                    </div>

                    <div className="flex gap-2 pt-2">
                        {editData && (
                            <button
                                type="button"
                                onClick={onCancelEdit}
                                className="flex-1 h-10 rounded-md border border-gray-200 bg-transparent text-sm font-medium hover:bg-gray-100 dark:border-gray-800 dark:hover:bg-gray-800"
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            className={cn(
                                "flex-1 h-10 rounded-md text-sm font-medium text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-950",
                                type === 'income'
                                    ? "bg-green-600 hover:bg-green-700 focus:ring-green-500"
                                    : "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500"
                            )}
                        >
                            {editData ? 'Update Transaction' : (type === 'income' ? 'Add Income' : 'Add Expense')}
                        </button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
