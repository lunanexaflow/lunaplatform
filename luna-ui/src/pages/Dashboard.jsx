import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Activity, Zap, CheckCircle, Clock } from "lucide-react";

// Mock Data for Charts
const data = [
    { name: "Mon", runs: 40, success: 38 },
    { name: "Tue", runs: 30, success: 28 },
    { name: "Wed", runs: 55, success: 50 },
    { name: "Thu", runs: 80, success: 75 },
    { name: "Fri", runs: 65, success: 63 },
    { name: "Sat", runs: 90, success: 88 },
    { name: "Sun", runs: 120, success: 115 },
];

export default function Dashboard() {
    const [automations, setAutomations] = useState([]);

    useEffect(() => {
        try {
            // Load real automations if available, otherwise mock
            const raw = localStorage.getItem("luna_automations_v1");
            if (raw) {
                setAutomations(JSON.parse(raw));
            } else {
                setAutomations([
                    { id: "1", name: "Invoice Processor", lastRun: "2 mins ago", status: "active" },
                    { id: "2", name: "Email Outreach", lastRun: "1 hour ago", status: "idle" },
                    { id: "3", name: "Data Scraper", lastRun: "Running...", status: "active" },
                ]);
            }
        } catch (e) { }
    }, []);

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-light text-white tracking-wide">Overview</h1>
                    <p className="text-gray-400 text-sm mt-1">System performance and active robots</p>
                </div>
                <div className="flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-cyan-900/30 text-cyan-400 text-xs border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.15)] flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                        System Operational
                    </span>
                </div>
            </div>



            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Total Executions", val: "1,294", icon: Activity, color: "#06b6d4" },
                    { label: "Active Robots", val: automations.length || "3", icon: Zap, color: "#8b5cf6" },
                    { label: "Success Rate", val: "98.2%", icon: CheckCircle, color: "#10b981" },
                    { label: "Avg. Duration", val: "4.2s", icon: Clock, color: "#f59e0b" },
                ].map((m, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-[#0b0f1a] border border-[#1f2a44] p-6 rounded-xl relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <m.icon size={48} color={m.color} />
                        </div>
                        <p className="text-gray-400 text-xs uppercase tracking-wider">{m.label}</p>
                        <p className="text-2xl text-white font-medium mt-1">{m.val}</p>
                        <div className="w-full h-1 bg-gray-800 mt-4 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: '70%', backgroundColor: m.color }} />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[350px]">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2 bg-[#0b0f1a] border border-[#1f2a44] p-6 rounded-xl shadow-lg relative"
                >
                    <h3 className="text-gray-300 text-sm mb-6 font-light">Execution Activity (7 Days)</h3>
                    <ResponsiveContainer width="100%" height="85%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorRuns" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1f2a44" horizontal={true} vertical={false} />
                            <XAxis dataKey="name" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
                            <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                                itemStyle={{ color: '#06b6d4' }}
                            />
                            <Area type="monotone" dataKey="runs" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorRuns)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="bg-[#0b0f1a] border border-[#1f2a44] p-6 rounded-xl shadow-lg overflow-y-auto"
                >
                    <h3 className="text-gray-300 text-sm mb-4 font-light">Your Robot Fleet</h3>
                    <div className="space-y-3">
                        {automations.map((bot, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#101528] border border-[#1f2a44]/50 hover:border-cyan-500/30 transition-colors group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className={`w-2 h-2 rounded-full ${bot.status === 'active' ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-gray-500'}`} />
                                    <div>
                                        <p className="text-sm text-gray-200 group-hover:text-cyan-400 transition-colors">{bot.name || `Robot #${bot.id}`}</p>
                                        <p className="text-[10px] text-gray-500">{bot.lastRun || "Never executed"}</p>
                                    </div>
                                </div>
                                <Activity size={14} className="text-gray-600 group-hover:text-cyan-400" />
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
