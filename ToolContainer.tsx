
import React from 'react';

interface ToolContainerProps {
    title: string;
    icon: string;
    children: React.ReactNode;
}

const ToolContainer: React.FC<ToolContainerProps> = ({ title, icon, children }) => {
    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6 sm:p-8 animate-fadeIn">
            <div className="mb-6 pb-4 border-b border-slate-200 dark:border-slate-700">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
                    <i className={`${icon} text-indigo-500`}></i>
                    {title}
                </h1>
            </div>
            <div>
                {children}
            </div>
        </div>
    );
};

export default ToolContainer;