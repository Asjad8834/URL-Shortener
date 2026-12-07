
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import MyLinks from "./pages/MyLinks";
import Analytics from "./pages/Analytics";
import UrlDetails from "./pages/UrlDetails";

function NotFound() {
    return (
        <div className="page-container">
            <div className="empty-state">
                <h1>404</h1>
                <h2>Page not found</h2>
                <p>The page you're looking for doesn't exist.</p>
            </div>
        </div>
    );
}

export default function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app-layout">
            <Sidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="main-layout">
                <Topbar onMenu={() => setSidebarOpen(true)} />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/links" element={<MyLinks />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route
                            path="/links/:shortCode"
                            element={<UrlDetails />}
                        />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}
