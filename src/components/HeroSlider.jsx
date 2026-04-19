import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/splide/dist/css/splide.min.css';

import heroImage from "../assets/hero.webp";
import hero2 from "../assets/hero2.webp";
import hero3 from "../assets/hero3.webp";

export default function HeroSlider() {
  return (
    <div className="hero-slider">
      <Splide
        options={{
          type: 'fade',
          rewind: true,
          autoplay: true,
          interval: 3000,
          arrows: false,
          pagination: false,
          pauseOnHover: false,
          pauseOnFocus: false,
          drag: false,
        }}
        className="splide-container"
      >
        <SplideSlide>
          <img src={heroImage} className="slide-image" />
        </SplideSlide>

        <SplideSlide>
          <img src={hero2} className="slide-image" loading="lazy" />
        </SplideSlide>

        <SplideSlide>
          <img src={hero3} className="slide-image" loading="lazy" />
        </SplideSlide>
      </Splide>

      {/* overlay text optionnel */}
      <div className="hero-overlay"></div>
    </div>
  );
}