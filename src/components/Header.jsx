import { Wallet, Download } from 'lucide-react';

export function Header({ onExport }) {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/75 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/75 transition-all">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30">
                        <Wallet className="h-6 w-6" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white leading-none">
                            Expense<span className="text-blue-600">Tracker</span>
                        </h1>
                        <p className="text-[10px] text-gray-500 font-medium tracking-wide uppercase">Pro Edition</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={onExport}
                        className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 active:scale-95 transform"
                        title="Download Data"
                    >
                        <Download className="h-4 w-4" />
                        <span className="hidden md:inline">Export CSV</span>
                    </button>
                    <div className="h-5 w-[1px] bg-gray-300 dark:bg-gray-700 hidden sm:block"></div>
                    <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-700 rounded-md dark:bg-blue-900/30 dark:text-blue-400 border border-blue-100 dark:border-blue-900">
                        v2.0
                    </span>
                </div>
            </div>
        </header>
    );
}
