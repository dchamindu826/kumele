"use client";

import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Home,
  BarChart2,
  ShoppingBag,
  MessageCircle,
  Settings,
  Filter,
  ShoppingCart,
  Medal,
  Info,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Data ---

const pieData = [
  { name: "Gold", value: 22, color: "#EAB308" },
  { name: "Silver", value: 5, color: "#A3A3A3" },
  { name: "Bronze", value: 8, color: "#CA8A04" },
];

const barData = [
  { name: "Mar", value: 60, type: "normal" },
  { name: "Apr", value: 45, type: "normal" },
  { name: "May", value: 75, type: "normal" },
  {
    name: "Jun",
    value: 65,
    type: "highlight",
    details: [
      { title: "Group meditation", amount: 305, category: "Spirituality" },
      { title: "90's Hip-Hop", amount: 100, category: "House Fit..." },
    ],
  },
  { name: "Jul", value: 30, type: "normal" },
  { name: "Aug", value: 80, type: "normal" },
  { name: "Sep", value: 50, type: "normal" },
  { name: "Oct", value: 85, type: "normal" },
  { name: "Nov", value: 60, type: "normal" },
];

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// --- Components ---

// 1. Sidebar (Visible on Desktop/Large Tablet)
const Sidebar = () => {
  const menuItems = [
    { icon: Home, active: false },
    { icon: BarChart2, active: true },
    { icon: ShoppingBag, active: false },
    { icon: MessageCircle, active: false },
    { icon: Settings, active: false },
    { icon: Filter, active: false },
    { icon: ShoppingCart, active: false },
  ];

  return (
    <div className="hidden md:flex w-20 bg-white h-screen flex-col items-center py-6 shadow-sm border-r fixed left-0 top-0 z-20">
      <div className="mb-10 h-8"></div>
      <div className="flex flex-col gap-8 w-full mt-4">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`relative flex justify-center items-center w-full cursor-pointer h-10 transition-colors ${
              item.active ? "text-blue-600" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {item.active && (
              <motion.div
                layoutId="active-indicator"
                className="absolute left-0 w-1 h-8 bg-blue-600 rounded-r-md"
              />
            )}
            <item.icon size={24} />
          </div>
        ))}
      </div>
    </div>
  );
};

// 2. Mobile Bottom Navigation (Visible on Mobile Only)
const MobileNav = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50 px-6 py-3 flex justify-between items-center safe-area-pb">
        <Home className="text-gray-400" size={24} />
        <BarChart2 className="text-blue-600" size={24} />
        <ShoppingBag className="text-gray-400" size={24} />
        <Settings className="text-gray-400" size={24} />
    </div>
  );
};

// 3. Logo Component
const KumeleLogo = () => (
  <div className="flex gap-1 items-end h-6"> {/* Height fixed for alignment */}
      <div className="w-1.5 h-5 bg-yellow-400 rounded-full"></div>
      <div className="w-1.5 h-3 bg-yellow-400 rounded-full mb-0"></div>
      <div className="w-1.5 h-4 bg-yellow-400 rounded-full mb-0.5"></div>
  </div>
);

// 4. Custom Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    if (data.name === "Jun" && data.details) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-3 rounded-lg shadow-xl border border-gray-100 text-xs w-64 relative z-50"
        >
          <div className="flex justify-between items-start mb-2 pb-2 border-b border-dashed border-gray-200">
             <div className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-3 h-3 bg-white border-b border-r border-gray-100 rotate-45"></div>
             {data.details.map((item: any, idx: number) => (
               <div key={idx} className="flex flex-col gap-1 w-1/2 px-1">
                 <span className="font-bold text-gray-800">{item.title}</span>
                 <div className="flex items-center gap-1 text-gray-500">
                    <span className="font-semibold text-gray-900">${item.amount}</span>
                    <span className="text-[10px] truncate">{item.category}</span>
                 </div>
               </div>
             ))}
          </div>
        </motion.div>
      );
    }
    return (
        <div className="bg-black text-white text-xs p-2 rounded shadow-lg">
            {label}: {payload[0].value}
        </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState("2022");

  return (
    <div className="flex bg-gray-50 min-h-screen font-sans text-gray-800 pb-20 md:pb-0">
      <Sidebar />
      <MobileNav />
      
      {/* Main Content Area: Responsive Margin */}
      <main className="flex-1 md:ml-20 p-4 md:p-8 w-full">
        
        {/* Header: Logo and Profile */}
        <header className="flex justify-between items-center mb-6 md:mb-8">
            {/* Logo Section - Perfect Alignment */}
            <div className="flex items-center gap-2.5 h-10">
                <KumeleLogo />
                <span className="text-xl font-bold text-blue-600 leading-none pt-1">Kumele</span>
            </div>
            
            {/* Profile Pic */}
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-white shadow-sm cursor-pointer">
                <img 
                    src="https://i.pravatar.cc/150?img=12"
                    alt="Profile" 
                    className="w-full h-full object-cover"
                />
            </div>
        </header>

        {/* Dashboard Card */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm min-h-[600px] w-full">
            <h2 className="text-lg md:text-xl font-bold mb-8">History & Statistics</h2>

            {/* Layout: Changed from Grid to Flex to remove middle space */}
            <div className="flex flex-col xl:flex-row gap-8 xl:gap-12">
                
                {/* 1. Reward Rings Section (Pie Chart) */}
                <div className="w-full xl:w-auto xl:min-w-[400px]">
                    <div className="flex items-center gap-2 mb-6">
                        <h3 className="text-base md:text-lg font-medium text-gray-700">Reward Rings</h3>
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 2, repeatDelay: 3 }}
                        >
                            <Medal className="text-gray-400" size={18} />
                        </motion.div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
                        <div className="w-48 h-48 relative">
                             <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        innerRadius={0}
                                        outerRadius={80}
                                        paddingAngle={0}
                                        dataKey="value"
                                        startAngle={90}
                                        endAngle={-270}
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="flex flex-col gap-4 w-full sm:w-auto">
                            {pieData.map((item, index) => (
                                <div key={index} className="flex flex-col">
                                    <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                                        {item.name}
                                        <Info size={12} className="text-gray-400" />
                                    </div>
                                    <span className="text-xs text-gray-500 pl-5">
                                        Achieved {item.value} {item.value > 1 ? 'medals' : 'medal'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. Money Earned Section (Bar Chart) - Fills remaining space */}
                <div className="flex-1 w-full mt-6 xl:mt-0">
                    <div className="flex justify-between items-start mb-4 relative z-10">
                        <div>
                            <span className="text-gray-500 text-sm">Money Earned</span>
                            <h3 className="text-2xl font-bold">$905</h3>
                        </div>

                        {/* Dropdown Section */}
                        <div className="relative">
                            <button 
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-200 transition-colors"
                            >
                                {selectedYear} <ChevronDown size={14} className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="absolute right-0 top-full mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                                    >
                                        <div className="max-h-60 overflow-y-auto py-2">
                                            {months.map((month, index) => (
                                                <div 
                                                    key={index}
                                                    className="px-4 py-2 hover:bg-blue-50 text-sm text-gray-600 hover:text-blue-600 cursor-pointer transition-colors"
                                                    onClick={() => setIsDropdownOpen(false)}
                                                >
                                                    {month}
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="h-64 w-full relative mt-8">
                         {/* Dotted line decoration - responsive positioning */}
                         <div className="hidden sm:block absolute top-[-5px] left-[42%] h-20 border-l-2 border-dashed border-gray-200 z-0"></div>

                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={barData} barSize={40}>
                                <XAxis 
                                    dataKey="name" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fontSize: 12, fill: '#6B7280' }} 
                                    dy={10}
                                />
                                <Tooltip 
                                    content={<CustomTooltip />} 
                                    cursor={{ fill: 'transparent' }}
                                    defaultIndex={3} 
                                    active={true}
                                />
                                <Bar 
                                    dataKey="value" 
                                    radius={[8, 8, 8, 8]}
                                    animationDuration={1500}
                                >
                                    {barData.map((entry, index) => (
                                        <Cell 
                                            key={`cell-${index}`} 
                                            fill={entry.type === 'highlight' ? '#FBBF24' : '#1D4ED8'} 
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </div>
      </main>
    </div>
  );
}