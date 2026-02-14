import { useState, useEffect } from 'react';
import { Target, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

export function BudgetCard({ transactions }) {
    const [budget, setBudget] = useState(() => {
        return parseFloat(localStorage.getItem('monthlyBudget')) || 0;
    });
    const [isEditing, setIsEditing] = useState(false);
    const [newBudget, setNewBudget] = useState(budget.toString());

    useEffect(() => {
        localStorage.setItem('monthlyBudget', budget.toString());
    }, [budget]);

    // Calculate current month's expenses
    const currentMonth = new Date().toISOString().slice(0, 7);
    const totalExpenses = transactions
        .filter(t => t.date.startsWith(currentMonth) && (t.type === 'expense' || !t.type))
        .reduce((sum, t) => sum + t.amount, 0);

    const percentage = budget > 0 ? (totalExpenses / budget) * 100 : 0;
    const isOverBudget = percentage > 100;
    const isNearLimit = percentage > 85;

    const handleSave = () => {
        const val = parseFloat(newBudget);
        if (!isNaN(val) && val >= 0) {
            setBudget(val);
            setIsEditing(false);
            toast.success('Monthly budget updated');
        }
    };

    return (
        <Card className={cn(
            "border-l-4 overflow-hidden transition-colors",
            isOverBudget ? "border-l-red-500 bg-red-50/50 dark:bg-red-900/10" :
                isNearLimit ? "border-l-yellow-500 bg-yellow-50/50 dark:bg-yellow-900/10" :
                    "border-l-blue-500"
        )}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    Monthly Budget ({new Date().toLocaleString('default', { month: 'long' })})
                </CardTitle>
                <Target className={cn(
                    "h-4 w-4",
                    isOverBudget ? "text-red-500" : "text-blue-500"
                )} />
            </CardHeader>
            <CardContent>
                <div className="flex items-end justify-between mb-2">
                    <div>
                        <span className={cn(
                            "text-2xl font-bold",
                            isOverBudget ? "text-red-600 dark:text-red-400" : "text-gray-900 dark:text-gray-100"
                        )}>
                            ${totalExpenses.toFixed(0)}
                        </span>
                        <span className="text-gray-400 text-sm ml-1">
                            / ${budget.toLocaleString()}
                        </span>
                    </div>
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium"
                    >
                        {isEditing ? 'Cancel' : 'Edit Budget'}
                    </button>
                </div>

                {isEditing ? (
                    <div className="flex gap-2 mt-2">
                        <input
                            type="number"
                            value={newBudget}
                            onChange={(e) => setNewBudget(e.target.value)}
                            className="flex-1 h-8 rounded-md border border-gray-300 px-2 text-sm dark:bg-gray-800 dark:border-gray-700"
                            placeholder="Set limit"
                            autoFocus
                        />
                        <button
                            onClick={handleSave}
                            className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700"
                        >
                            Save
                        </button>
                    </div>
                ) : (
                    <div className="space-y-1">
                        <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className={cn(
                                    "h-full transition-all duration-500 ease-out rounded-full",
                                    isOverBudget ? "bg-red-500" : isNearLimit ? "bg-yellow-500" : "bg-blue-500"
                                )}
                                style={{ width: `${Math.min(percentage, 100)}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className={cn(
                                "font-medium",
                                isOverBudget ? "text-red-600" : isNearLimit ? "text-yellow-600" : "text-green-600"
                            )}>
                                {percentage.toFixed(0)}% used
                            </span>
                            <span className="text-gray-500">
                                ${(budget - totalExpenses).toFixed(0)} remaining
                            </span>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
