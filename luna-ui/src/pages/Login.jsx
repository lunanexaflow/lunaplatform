import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Lock, User, ArrowRight } from "lucide-react";

export default function Login() {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [clientId, setClientId] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const formData = new FormData();
            formData.append('username', clientId);
            formData.append('password', password);

            const response = await fetch("http://127.0.0.1:8000/token", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                throw new Error("Invalid credentials");
            }

            const data = await response.json();
            localStorage.setItem("luna_auth", data.access_token);
            navigate("/dashboard");
        } catch (err) {
            setError("Invalid Client ID or Password");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-screen h-screen bg-[#050a14] relative overflow-hidden flex items-center justify-center font-sans tracking-wide">
            {/* Background Ambience */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-900/20 blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/10 blur-[120px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md p-8"
            >
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl shadow-2xl p-8 transition-all hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_40px_rgba(0,100,255,0.15)] group">

                    <div className="text-center mb-10">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block"
                        >
                            <h1 className="text-4xl font-light text-white tracking-widest uppercase mb-2">Luna</h1>
                            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-70" />
                            <p className="text-xs text-cyan-200/60 mt-2 uppercase tracking-[0.3em]">NexaFlow Platform</p>
                        </motion.div>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center tracking-wide"
                            >
                                {error}
                            </motion.div>
                        )}
                        <div className="space-y-2">
                            <label className="text-xs uppercase text-gray-500 tracking-wider ml-1">Client ID</label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="text"
                                    className="w-full bg-black/20 border border-white/5 rounded-lg py-3 pl-10 pr-4 text-gray-200 outline-none focus:border-cyan-500/50 focus:bg-black/40 transition-all font-light"
                                    placeholder="Enter your ID"
                                    value={clientId}
                                    onChange={(e) => setClientId(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase text-gray-500 tracking-wider ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <input
                                    type="password"
                                    className="w-full bg-black/20 border border-white/5 rounded-lg py-3 pl-10 pr-4 text-gray-200 outline-none focus:border-cyan-500/50 focus:bg-black/40 transition-all font-light"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3 mt-4 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-medium shadow-lg shadow-cyan-900/20 hover:shadow-cyan-500/30 transition-all flex items-center justify-center gap-2 group-hover:from-cyan-500 group-hover:to-blue-500"
                            disabled={loading}
                        >
                            {loading ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>Access Platform</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-[10px] text-gray-600 uppercase tracking-widest">Authorized Personnel Only</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
