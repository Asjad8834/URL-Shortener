
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Link2,
    ChartNoAxesCombined,
    Zap
} from "lucide-react";

const navigation = [
    {
        name: "Overview",
        path: "/",
        icon: LayoutDashboard,
        end: true
    },
    {
        name: "My Links",
        path: "/links",
        icon: Link2
    },
    {
        name: "Analytics",
        path: "/analytics",
        icon: ChartNoAxesCombined
    }
];

export default function Sidebar({ open, onClose }) {
    return (
        <>
            {/* Mobile backdrop */}
            <div
                className={`sidebar-backdrop ${open ? "show" : ""}`}
                onClick={onClose}
            />

            <aside className={`sidebar glass-panel ${open ? "sidebar-open" : ""}`}>

                {/* Brand */}
                <div className="brand">
                    <span className="brand-mark">
                        <Link2 size={21} />
                    </span>

                    <span>
                        Short<span className="accent-text">It</span><b>.</b>
                    </span>
                </div>

                {/* Navigation */}
                <div className="nav-label">
                    WORKSPACE
                </div>

                <nav className="side-nav">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                onClick={onClose}
                                className={({ isActive }) =>
                                    `nav-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon size={18} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Bottom section */}
                <div className="sidebar-bottom">
                    <div className="upgrade-card">
                        <div className="upgrade-icon">
                            <Zap size={17} />
                        </div>

                        <strong>Keep it short.</strong>

                        <p>
                            Your links, all in one place.
                            Fast, simple and shareable.
                        </p>

                        <span className="upgrade-caption">
                            SHORTIT WORKSPACE
                        </span>
                    </div>

                    <div className="sidebar-foot">
                        <span>Made for sharing</span>
                        <span>✦</span>
                    </div>
                </div>

            </aside>
        </>
    );
}
