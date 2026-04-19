import Profile from './Profile';
import SocialMedia from './SocialMedia';
import firstProfile from '../assets/profile1.webp';
import secondProfile from '../assets/profile2.webp';
import thirdProfile from '../assets/profile3.webp';  
import HeroSlider from './HeroSlider';

export default function Hero(){
    const socialMediaLinks = [
        { icon: 'fa-brands fa-instagram', link: 'https://www.instagram.com/' },
        { icon: 'fa-brands fa-tiktok', link: 'https://www.tiktok.com/' },
        { icon: 'fa-brands fa-facebook-f', link: 'https://www.facebook.com/' },
    ];
    return (
        <div className="hero">
            <div className="hero-top">
                <div className="hero-text">
                    <h2 className="hero-title">Unleash Your Inner Champion Today.</h2>
                    <h2 className="hero-title">All In One Place.</h2>
                </div>
                <div className="hero-description">
                    <p>Join the ultimate tennis experience - where passion meets performance.</p>
                    <p>and every swing brings you closer to victory.</p>
                </div>
                <button className="hero-button">Start your own journey</button>
            </div>
            <div className="hero-bottom">
                <div className="hero-info">
                    <p>Train with real professionals <br/>Get the real results.</p>
                    <div className="profiles">
                        <Profile image={firstProfile} />
                        <Profile image={secondProfile} />
                        <Profile image={thirdProfile} />
                    </div>
                </div>
                <div className="hero-social">
                    {socialMediaLinks.map((social, index) => (
                        <SocialMedia key={index} icon={social.icon} link={social.link} />
                    ))}
                </div>
            </div>
            <HeroSlider />
        </div>
    )
}