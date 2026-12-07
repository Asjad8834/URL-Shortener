
import { useEffect, useState } from "react";
import {
    MousePointerClick,
    Link2,
    TrendingUp,
    Activity,
    Trophy,
} from "lucide-react";

import StatsCard from "../components/StatsCard";
import { getUrls, getShortUrl } from "../services/api";

export default function Analytics() {
    const [urls, setUrls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchAnalytics() {
            try {
                const response = await getUrls();

                setUrls(
                    Array.isArray(response?.data)
                        ? response.data
                        : []
                );
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load analytics."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchAnalytics();
    }, []);

    const totalLinks = urls.length;

    const totalClicks = urls.reduce(
        (total, url) => total + (Number(url.clickCount) || 0),
        0
    );

    const clickedLinks = urls.filter(
        (url) => Number(url.clickCount) > 0
    ).length;

    const averageClicks = totalLinks
        ? (totalClicks / totalLinks).toFixed(1)
        : "0";

    const topUrls = [...urls]
        .sort(
            (a, b) =>
                (Number(b.clickCount) || 0) -
                (Number(a.clickCount) || 0)
        )
        .slice(0, 5);

    if (loading) {
        return (
            <div className="page-container">
                <div className="empty-state">Loading analytics...</div>
            </div>
        );
    }

    return (
        <div className="page-container">
            <section className="page-heading">
                <div>
                    <p className="eyebrow">PERFORMANCE</p>
                    <h1>Analytics</h1>
                    <p className="page-description">
                        Understand how your shortened links are performing.
                    </p>
                </div>
            </section>

            {error && <div className="error-message">{error}</div>}

            <section className="stats-grid">
                <StatsCard
                    title="Total Clicks"
                    value={totalClicks.toLocaleString()}
                    description="Across all your links"
                    icon={MousePointerClick}
                />

                <StatsCard
                    title="Total Links"
                    value={totalLinks}
                    description="Shortened URLs created"
                    icon={Link2}
                />

                <StatsCard
                    title="Average Clicks"
                    value={averageClicks}
                    description="Clicks per link"
                    icon={TrendingUp}
                />

                <StatsCard
                    title="Engaged Links"
                    value={clickedLinks}
                    description="Links that received clicks"
                    icon={Activity}
                />
            </section>

            <section className="analytics-section glass-panel">
                <div className="section-heading">
                    <div className="section-title-with-icon">
                        <Trophy size={20} />
                        <h2>Top Performing Links</h2>
                    </div>

                    <p>Ranked by total clicks.</p>
                </div>

                {topUrls.length === 0 ? (
                    <div className="empty-state">
                        <MousePointerClick size={30} />
                        <h3>No analytics available</h3>
                        <p>
                            Create a link and share it to start collecting clicks.
                        </p>
                    </div>
                ) : (
                    <div className="top-links-list">
                        {topUrls.map((url, index) => {
                            const clicks = Number(url.clickCount) || 0;
                            const percentage = totalClicks
                                ? (clicks / totalClicks) * 100
                                : 0;

                            return (
                                <div
                                    className="top-link-item"
                                    key={url._id || url.shortCode}
                                >
                                    <div className="top-link-rank">
                                        #{index + 1}
                                    </div>

                                    <div className="top-link-content">
                                        <strong>
                                            {getShortUrl(url.shortCode)}
                                        </strong>

                                        <span>{url.originalUrl}</span>

                                        <div className="analytics-progress">
                                            <div
                                                className="analytics-progress-fill"
                                                style={{
                                                    width: `${percentage}%`,
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div className="top-link-clicks">
                                        <strong>{clicks.toLocaleString()}</strong>
                                        <span>clicks</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
