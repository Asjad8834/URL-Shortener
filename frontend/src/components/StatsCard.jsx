
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatsCard({
    title,
    value,
    description,
    icon: Icon,
    trend,
}) {
    return (
        <div className="stats-card glass-panel">
            <div className="stats-card-top">
                <div>
                    <p className="stats-card-title">{title}</p>
                    <h2 className="stats-card-value">{value}</h2>
                </div>

                {Icon && (
                    <div className="stats-card-icon">
                        <Icon size={21} />
                    </div>
                )}
            </div>

            <div className="stats-card-bottom">
                <span className="stats-card-description">
                    {description}
                </span>

                {trend !== undefined && trend !== null && (
                    <span className="stats-card-trend">
                        {trend >= 0 ? (
                            <TrendingUp size={14} />
                        ) : (
                            <TrendingDown size={14} />
                        )}
                        {Math.abs(trend)}%
                    </span>
                )}
            </div>
        </div>
    );
}
