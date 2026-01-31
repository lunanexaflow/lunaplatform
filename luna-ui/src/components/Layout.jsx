import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Box, Settings, LogOut } from "lucide-react";

export default function Layout() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        localStorage.removeItem("luna_auth");
        navigate("/login");
    };

    const navItems = [
        { icon: LayoutDashboard, label: "Overview", path: "/dashboard" },
        { icon: Box, label: "Robots", path: "/robots" }, // Placeholder for now
        { icon: Settings, label: "Settings", path: "/settings" },
    ];

    return (
        <div className="flex w-screen h-screen bg-[#050a14] overflow-hidden text-gray-300 font-sans">
            {/* Sidebar */}
            <div className="w-64 bg-[#0b0f1a] border-r border-[#1f2a44] flex flex-col">
                <div className="p-6 border-b border-[#1f2a44]">
                    <h1 className="text-xl font-light tracking-widest text-white uppercase">Luna <span className="text-cyan-400 text-xs">Platform</span></h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <button
                                key={item.path}
                                onClick={() => navigate(item.path)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${isActive
                                        ? "bg-cyan-900/20 text-cyan-400 border border-cyan-500/20"
                                        : "hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </button>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-[#1f2a44]">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-red-400 hover:bg-red-900/10 transition-colors"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-[#050a14] to-[#050a14]">
                <Outlet />
            </div>
        </div>
    );
}
