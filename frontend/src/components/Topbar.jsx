
import { Menu, ExternalLink } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageTitles = {
    "/": {
        title: "Overview",
        description: "Your links at a glance."
    },
    "/links": {
        title: "My Links",
        description: "Manage all your shortened URLs."
    },
    "/analytics": {
        title: "Analytics",
        description: "Understand how your links are performing."
    }
};

export default function Topbar({ onMenu }) {
    const location = useLocation();

    const page =
        pageTitles[location.pathname] || {
            title: "Link Details",
            description: "Your shortened link information."
        };

    return (
        <header className="topbar">

            {/* Mobile menu */}
            <button
                className="icon-button mobile-menu"
                onClick={onMenu}
                aria-label="Open navigation"
            >
                <Menu size={20} />
            </button>

            {/* Page heading */}
            <div className="page-heading">
                <h1>{page.title}</h1>
                <p>{page.description}</p>
            </div>

            {/* Right section */}
            <div className="topbar-right">

                <div className="status-pill">
                    <span className="status-dot" />
                    API workspace
                </div>

                <a
                    className="icon-button"
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="External link"
                >
                    <ExternalLink size={17} />
                </a>

                <div className="avatar">
                    S
                </div>

            </div>
        </header>
    );
}
