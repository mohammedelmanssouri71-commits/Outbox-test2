export default function SocialMedia({icon, link}) {
    return (
        <div className="social-item">
            <a href={link} target="_blank" rel="noopener noreferrer" className="social-link">
                <i className={icon}></i>
            </a>
        </div>
    )
}                               