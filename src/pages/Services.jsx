import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import service1 from "../assets/service1.webp";
import service2 from "../assets/service2.webp";

export default function Services() {
    return (
        <div className="services">
            <div className="services-header">
                <h3 className="services-title">Services</h3>
                <p className="services-description">Explore our full range of coaching, training, and tennis experiences. From first serve to match point -- we've got the right program for you.</p>
                <button className="services-button">Explore More <ArrowUpRight /></button>
            </div>
            <div className="training-programs">
                <p className="programs-title">Training Programs</p>
                <div className="programs-info">
                    <p>Programs designed for all ages and abilities.</p>
                    <button className="programs-button"><ArrowUpRight /></button>
                </div>
                <img src={service1} alt="Service 1" className="programs-image" loading="lazy" />
            </div>
            <div className="court-access">
                <div className="court-info">
                    <p className="court-title">Court Access</p>
                    <p className="court-subtitle">Hourly Court Rental</p>
                    <img src={service2} alt="Service 2" className="court-image" loading="lazy" />
                </div>
                <div className="court-description">
                    <p>Stop into a space built for players -- to grow, compete and thrive.</p>
                    <div className="court-navigation">
                        <button className="nav-button"><ArrowLeft /></button>
                        <button className="nav-button"><ArrowRight /></button>
                    </div>
                </div>
            </div>
        </div>
    )
}    