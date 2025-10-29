
import React, { useState, useMemo } from 'react';
import { TOOLS_DATA } from '../constants';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    activeToolId: string | null;
    onSelectTool: (toolId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeToolId, onSelectTool }) => {
    const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({});
    const [searchTerm, setSearchTerm] = useState('');

    const toggleCategory = (categoryId: string) => {
        setOpenCategories(prev => ({ ...prev, [categoryId]: !prev[categoryId] }));
    };

    const filteredTools = useMemo(() => {
        if (!searchTerm) {
            return TOOLS_DATA;
        }
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        const filtered: typeof TOOLS_DATA = {};

        for (const categoryId in TOOLS_DATA) {
            const category = TOOLS_DATA[categoryId];
            const matchingTools = category.tools.filter(tool =>
                tool.name.toLowerCase().includes(lowerCaseSearchTerm)
            );

            if (matchingTools.length > 0) {
                filtered[categoryId] = {
                    ...category,
                    tools: matchingTools,
                };
            }
        }
        return filtered;
    }, [searchTerm]);

    const sidebarContent = (
        <nav className={`fixed top-0 left-0 h-full w-[280px] bg-white dark:bg-slate-800/95 backdrop-blur-lg border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 z-50 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
             <div className="h-[60px] border-b border-slate-200 dark:border-slate-800 flex items-center px-4">
                <div className="relative w-full">
                     <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                    <input
                        type="text"
                        placeholder="Search for tools..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-100 dark:bg-slate-700 dark:text-white"
                    />
                </div>
            </div>
            <div className="flex-1 overflow-y-auto">
                {Object.keys(filteredTools).map(categoryId => {
                    const category = filteredTools[categoryId];
                    const isCategoryOpen = openCategories[categoryId] || !!searchTerm;
                    return (
                        <div key={categoryId} className="border-b border-slate-200 dark:border-slate-800">
                            <button
                                onClick={() => toggleCategory(categoryId)}
                                className="w-full flex items-center justify-between px-4 py-3 text-left font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors"
                            >
                                <span className="flex items-center gap-3 text-sm">
                                    <i className={`${category.icon} text-indigo-500 w-5 text-center`}></i>
                                    {category.title}
                                </span>
                                <i className={`fas fa-chevron-down transition-transform duration-200 ${isCategoryOpen ? 'rotate-0' : '-rotate-90'}`}></i>
                            </button>
                            <ul className={`grid transition-all duration-300 ease-in-out ${isCategoryOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                <div className="overflow-hidden">
                                {category.tools.map(tool => (
                                    <li key={tool.id}>
                                        <button
                                            onClick={() => onSelectTool(tool.id)}
                                            className={`w-full text-left py-2.5 px-4 pl-12 flex items-center gap-3 transition-colors text-sm relative ${activeToolId === tool.id ? 'text-indigo-600 dark:text-indigo-400 font-medium' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700/50'}`}
                                        >
                                            {activeToolId === tool.id && <div className="absolute left-0 top-0 h-full w-1 bg-indigo-500 rounded-r-full"></div>}
                                            <span className="flex-grow">{tool.name}</span>
                                            {tool.isPlaceholder && (
                                                <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                                                    DEMO
                                                </span>
                                            )}
                                        </button>
                                    </li>
                                ))}
                                </div>
                            </ul>
                        </div>
                    );
                })}
                 {Object.keys(filteredTools).length === 0 && (
                    <div className="p-6 text-center text-slate-500 dark:text-slate-400">
                        <p>No tools found for "{searchTerm}"</p>
                    </div>
                )}
            </div>
        </nav>
    );

    return (
        <>
            {sidebarContent}
            {isOpen && <div onClick={onClose} className="fixed inset-0 bg-black/50 z-40 lg:hidden"></div>}
        </>
    );
};

export default Sidebar;