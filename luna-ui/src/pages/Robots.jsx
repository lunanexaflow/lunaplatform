import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, Activity, Clock, Zap } from "lucide-react";

export default function Robots() {
    const [robots, setRobots] = useState([]);
    const [runningTask, setRunningTask] = useState(false);

    useEffect(() => {
        fetchRobots();
    }, []);

    const fetchRobots = async () => {
        try {
            const res = await fetch('http://localhost:8000/robots/');
            if (res.ok) {
                const data = await res.json();
                setRobots(data);
            }
        } catch (err) {
            console.error("Failed to fetch robots:", err);
        }
    };

    const handleRunRobot = async (workflowId) => {
        if (!workflowId) {
            alert("This robot has no workflow ID configured.");
            return;
        }

        setRunningTask(true);
        try {
            const response = await fetch('http://localhost:8000/executions/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ workflow_id: workflowId, status: 'pending' })
            });

            if (!response.ok) throw new Error('Failed to start task');
            alert("Task started successfully!");
        } catch (err) {
            console.error("Error running task:", err);
            alert("Failed to run task via Backend API. Ensure Backend is running on port 8000.");
        } finally {
            setRunningTask(false);
        }
    };

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-light text-white tracking-wide">Robots</h1>
                    <p className="text-gray-400 text-sm mt-1">Manage and execute your automated tasks (Database Powered)</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {robots.map((robot) => (
                    <motion.div
                        key={robot.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#0b0f1a] border border-[#1f2a44] p-6 rounded-xl relative overflow-hidden group hover:border-cyan-500/30 transition-all"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Zap size={48} className="text-cyan-400" />
                        </div>

                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-cyan-900/20 rounded-lg text-cyan-400">
                                <Activity size={24} />
                            </div>
                            <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded border border-green-500/20">
                                Ready
                            </span>
                        </div>

                        <h3 className="text-xl text-white font-medium mb-1">{robot.name}</h3>
                        <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{robot.description || "No description provided."}</p>

                        <button
                            onClick={() => handleRunRobot(robot.workflow_id)}
                            disabled={runningTask}
                            className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-medium shadow-lg shadow-cyan-900/20 hover:shadow-cyan-900/40 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {runningTask ? (
                                <>
                                    <Clock className="animate-spin" size={18} />
                                    <span>Running...</span>
                                </>
                            ) : (
                                <>
                                    <Play size={18} fill="currentColor" />
                                    <span>Run Task</span>
                                </>
                            )}
                        </button>
                    </motion.div>
                ))}

                {/* Placeholder for adding new robots */}
                <div className="border border-dashed border-[#1f2a44] rounded-xl flex flex-col items-center justify-center p-6 text-gray-500 gap-4 min-h-[200px]">
                    <div className="w-12 h-12 rounded-full bg-[#101528] flex items-center justify-center text-gray-600">
                        <Zap size={24} />
                    </div>
                    <p className="text-sm">Add more robots to Database</p>
                </div>
            </div>
        </div>
    );
}
