

import React from 'react';

interface HeaderProps {
    onToggleSidebar: () => void;
    onToggleTheme: () => void;
    theme: 'light' | 'dark';
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar, onToggleTheme, theme }) => {
    return (
        <header className="fixed top-0 left-0 right-0 h-[60px] bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 sm:px-6 z-50">
            <div className="flex items-center gap-3">
                 <button onClick={onToggleSidebar} className="lg:hidden text-slate-500 dark:text-slate-400 text-xl p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <i className="fas fa-bars"></i>
                </button>
                <div className="text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                    <i className="fas fa-tools text-indigo-500"></i>
                    <span>UtilityHub</span>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button onClick={onToggleTheme} className="text-slate-500 dark:text-slate-400 text-lg p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <i className={theme === 'light' ? 'fas fa-moon' : 'fas fa-sun'}></i>
                </button>
            </div>
        </header>
    );
};

export default Header;