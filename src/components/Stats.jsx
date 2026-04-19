import AnimatedNumber from "./AnimatedNumber";

export default function Stats({number, title}) {
    return (
        <div className="stat-item">
            <AnimatedNumber numberString={number} className="stat-number" />
            <p className="stat-title">{title}</p>
        </div>
    )
}