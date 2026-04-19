

export default function Profile({image}) {
    return (
        <div className="profile">
            <img src={image} alt="Profile" className="profile-image" />
        </div>
    )
}