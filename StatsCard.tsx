
import React from 'react';

interface StatsCardProps {
    label: string;
    value: string | number;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value }) => {
    return (
        <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg text-left border-l-4 border-indigo-500">
            <div className="text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider">{label}</div>
            <div className="text-2xl font-bold text-slate-800 dark:text-slate-200 mt-1">{value}</div>
        </div>
    );
};

export default StatsCard;