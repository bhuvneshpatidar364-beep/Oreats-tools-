

import React from 'react';
import { TOOLS_DATA } from '../constants';

interface WelcomeProps {
    onSelectTool: (toolId: string) => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onSelectTool }) => {
    return (
        <div className="animate-fadeIn">
            <div className="text-center p-6 sm:p-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm mb-12">
                <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
                    <span className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-transparent bg-clip-text">
                        UtilityHub
                    </span>
                </h1>
                <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                    Your all-in-one toolbox for development, design, and daily tasks. Over 100+ tools, instantly accessible and easy to use.
                </p>
            </div>
            <div className="space-y-12">
                {Object.values(TOOLS_DATA).map(category => (
                    <div key={category.title}>
                        <h2 className="text-xl sm:text-2xl font-bold mb-6 flex items-center gap-3 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700 pb-3">
                            <i className={`${category.icon} text-indigo-500`}></i>
                            <span>{category.title}</span>
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                            {category.tools.map(tool => (
                                <button
                                    key={tool.id}
                                    onClick={() => onSelectTool(tool.id)}
                                    className="relative bg-white dark:bg-slate-800 rounded-lg p-4 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-left h-full flex flex-col items-start justify-start group"
                                >
                                    {tool.isPlaceholder && (
                                        <span className="absolute top-2 right-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
                                            DEMO
                                        </span>
                                    )}
                                    <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-slate-700 flex items-center justify-center mb-4 transition-colors duration-300 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-500/20">
                                        <i className={`${tool.icon} text-xl text-indigo-500 dark:text-indigo-400 transition-colors duration-300`}></i>
                                    </div>
                                    <h3 className="text-sm font-semibold text-slate-800 dark:text-white flex-grow">{tool.name}</h3>
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Welcome;