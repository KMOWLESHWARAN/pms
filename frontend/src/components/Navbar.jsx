import React, { useState, useEffect } from 'react';
import { Bell, LogOut, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSearch } from '../context/SearchContext';

function Navbar() {
    const navigate = useNavigate();
    const { searchQuery, setSearchQuery } = useSearch();
    const [notifications, setNotification] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        const fetchNotification = async () => {
            try {
                const token = localStorage.getItem("token");
                const res = await fetch("http://localhost:5000/api/notifications", {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                if (res.ok) {
                    const data = await res.json();
                    setNotification(data.notifications);
                }
            } catch (err) {
                console.error("Failed to fetch notifications", err);
            }

        };
        const userStr = localStorage.getItem("user");
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.role === 'admin') {
                fetchNotification();
            }
        }
    }, []);

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };
    
    const markRead = async (id) => {
        try {
            const token = localStorage.getItem("token");
            await fetch(`http://localhost:5000/api/notifications/${id}/read`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setNotification(notifications.map(n =>
                n.id === id ? { ...n, isRead: true } : n
            ));
        } catch (err) {
            console.error("Failed", err);
        }
    };

    return (
        <div className="bg-white px-2 py-4 flex justify-between items-center gap-6 mb-6 rounded-2xl shadow-sm border border-gray-100">
            
            {/* Global Search Bar */}
            <div className="flex-1 max-w-xl relative group ml-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              <input 
                type="text" 
                placeholder="Search analytics, orders, products..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border-none focus:ring-2 focus:ring-blue-500/20 rounded-xl py-3 pl-12 pr-4 text-sm transition-all outline-none text-gray-700"
              />
            </div>

            <div className="flex items-center gap-4 mr-4">
                <div className="relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className="relative p-2.5 text-gray-500 hover:bg-gray-50 rounded-xl transition-all duration-200 active:scale-95"
                    >
                        <Bell size={22} />
                        {unreadCount > 0 && (
                            <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-white">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showNotifications && (
                        <div className="absolute right-0 mt-3 w-80 bg-white border border-gray-100 shadow-xl rounded-2xl z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                            <div className="bg-gray-50/50 px-4 py-3 border-b border-gray-100 font-semibold text-gray-700 flex justify-between items-center text-sm">
                                <span>Notifications</span>
                                {unreadCount > 0 && <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full uppercase tracking-wider">{unreadCount} new</span>}
                            </div>

                            <div className="max-h-64 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-8 text-center text-gray-400 text-sm">No new notifications</div>
                                ) : (
                                    notifications.map(notif => (
                                        <div
                                            key={notif.id}
                                            onClick={() => { if (!notif.isRead) markRead(notif.id); }}
                                            className={`p-4 border-b border-gray-50 cursor-pointer transition-colors ${notif.isRead ? 'bg-white text-gray-400' : 'bg-blue-50/50 hover:bg-blue-50 text-gray-800'}`}
                                        >
                                            <p className="text-sm leading-relaxed">{notif.message}</p>
                                            <span className="text-[10px] text-gray-400 mt-1.5 block font-medium">
                                                {new Date(notif.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="h-8 w-px bg-gray-100 mx-2" />

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 font-semibold text-sm rounded-xl transition-all active:scale-95"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </div>
    )
}

export default Navbar;