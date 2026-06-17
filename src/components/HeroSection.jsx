import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import gymHero from '../assets/gym_hero_main.png';
import gymBarbell from '../assets/gym_barbell_grip.png';
import gymMuscle from '../assets/gym_muscle_flex.png';
import gymEquipment from '../assets/gym_equipment_rack.png';
import gymRunning from '../assets/gym_running_track.png';

export default function HeroSection() {
  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <section className="gym-hero" id="gym-hero">
      {/* ── Floating particles ── */}
      <div className="particles" aria-hidden="true">
        {[...Array(18)].map((_, i) => (
          <span key={i} className={`particle p${i + 1}`} />
        ))}
      </div>

      {/* ── Nav bar ── */}
      <nav className="gym-nav" data-aos="fade-down">
        <div className="gym-nav__logo">
          <span className="gym-nav__logo-icon">⚡</span>
          <span>IRON<strong>FORGE</strong></span>
        </div>
        <ul className="gym-nav__links">
          <li><a href="#gym-hero">Home</a></li>
          <li><a href="#programs">Programs</a></li>
          <li><a href="#coaches">Coaches</a></li>
          <li><a href="#pricing">Pricing</a></li>
        </ul>
        <a href="#join" className="gym-btn gym-btn--sm">Join Now</a>
      </nav>

      {/* ── Headline ── */}
      <div className="gym-headline" data-aos="fade-up" data-aos-delay="100">
        <span className="gym-headline__tag">🔥 #1 Premium Fitness Studio</span>
        <h1 className="gym-headline__title">
          Forge Your<br />
          <em className="gym-headline__accent">Ultimate</em> Body
        </h1>
        <p className="gym-headline__sub">
          World-class equipment · Elite coaches · Proven results.
          <br />Start your transformation today.
        </p>
        <div className="gym-headline__cta">
          <a href="#join" className="gym-btn gym-btn--primary">Start Free Trial</a>
          <a href="#programs" className="gym-btn gym-btn--ghost">View Programs</a>
        </div>
      </div>

      {/* ══════════════ BENTO GRID ══════════════ */}
      <div className="bento-grid">

        {/* Card 1 – Large hero image */}
        <div
          className="bento-card bento-card--hero"
          data-aos="fade-right"
          data-aos-delay="0"
        >
          <img src={gymHero} alt="Elite athlete squatting" className="bento-card__img" />
          <div className="bento-card__overlay">
            <span className="bento-badge bento-badge--fire">🔥 Power Zone</span>
            <h2 className="bento-card__title">Train Like<br />A Champion</h2>
            <p className="bento-card__desc">Push beyond every limit with our pro-grade free-weight zone.</p>
          </div>
        </div>

        {/* Card 2 – Stats card */}
        <div
          className="bento-card bento-card--stats"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="bento-stats">
            <div className="bento-stat">
              <span className="bento-stat__num">12K<sup>+</sup></span>
              <span className="bento-stat__label">Active Members</span>
            </div>
            <div className="bento-stat">
              <span className="bento-stat__num">98<sup>%</sup></span>
              <span className="bento-stat__label">Success Rate</span>
            </div>
            <div className="bento-stat">
              <span className="bento-stat__num">50<sup>+</sup></span>
              <span className="bento-stat__label">Expert Coaches</span>
            </div>
            <div className="bento-stat">
              <span className="bento-stat__num">24<sup>/7</sup></span>
              <span className="bento-stat__label">Open Always</span>
            </div>
          </div>
          <div className="bento-card__glow bento-card__glow--orange" />
        </div>

        {/* Card 3 – Equipment image */}
        <div
          className="bento-card bento-card--equipment"
          data-aos="zoom-in"
          data-aos-delay="150"
        >
          <img src={gymEquipment} alt="Premium dumbbell rack" className="bento-card__img" />
          <div className="bento-card__overlay bento-card__overlay--bottom">
            <span className="bento-badge">🏋️ 200+ Machines</span>
            <p className="bento-card__desc">World-class equipment, perfectly maintained.</p>
          </div>
        </div>

        {/* Card 4 – Muscle image */}
        <div
          className="bento-card bento-card--muscle"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          <img src={gymMuscle} alt="Athlete flexing" className="bento-card__img" />
          <div className="bento-card__overlay bento-card__overlay--center">
            <span className="bento-badge bento-badge--glow">💪 BUILD MUSCLE</span>
          </div>
        </div>

        {/* Card 5 – Quote card */}
        <div
          className="bento-card bento-card--quote"
          data-aos="flip-left"
          data-aos-delay="250"
        >
          <div className="bento-quote">
            <span className="bento-quote__icon">"</span>
            <p className="bento-quote__text">
              Pain is temporary. Glory is forever. Your body is your masterpiece — sculpt it.
            </p>
            <span className="bento-quote__author">— IronForge Philosophy</span>
          </div>
          <div className="bento-card__glow bento-card__glow--red" />
        </div>

        {/* Card 6 – Barbell grip image */}
        <div
          className="bento-card bento-card--grip"
          data-aos="zoom-in-up"
          data-aos-delay="300"
        >
          <img src={gymBarbell} alt="Gripping barbell" className="bento-card__img" />
          <div className="bento-card__overlay bento-card__overlay--bottom">
            <span className="bento-badge bento-badge--dark">🎯 Strength Training</span>
          </div>
        </div>

        {/* Card 7 – Cardio / running */}
        <div
          className="bento-card bento-card--cardio"
          data-aos="fade-up"
          data-aos-delay="350"
        >
          <img src={gymRunning} alt="Athlete running on treadmill" className="bento-card__img" />
          <div className="bento-card__overlay">
            <span className="bento-badge bento-badge--blue">🏃 Cardio Zone</span>
            <h3 className="bento-card__title bento-card__title--sm">Burn Fat, <br />Build Endurance</h3>
          </div>
        </div>

        {/* Card 8 – CTA card */}
        <div
          className="bento-card bento-card--cta"
          data-aos="zoom-in"
          data-aos-delay="400"
        >
          <div className="bento-cta">
            <span className="bento-cta__icon">🚀</span>
            <h3 className="bento-cta__heading">Ready to Start?</h3>
            <p className="bento-cta__sub">First month FREE. No contracts. Cancel anytime.</p>
            <a href="#join" className="gym-btn gym-btn--primary gym-btn--full">Get Started Free →</a>
          </div>
          <div className="bento-card__glow bento-card__glow--orange" />
        </div>

        {/* Card 9 – Features / pills */}
        <div
          className="bento-card bento-card--features"
          data-aos="fade-right"
          data-aos-delay="200"
        >
          <h3 className="bento-features__heading">What's Included</h3>
          <ul className="bento-features__list">
            {[
              { icon: '🥗', text: 'Nutrition Plans' },
              { icon: '🧘', text: 'Yoga & Recovery' },
              { icon: '🎧', text: 'Personal Coaching' },
              { icon: '📱', text: 'App Progress Tracking' },
              { icon: '🧊', text: 'Ice Bath & Sauna' },
              { icon: '🏆', text: 'Monthly Challenges' },
            ].map((f) => (
              <li key={f.text} className="bento-feature-pill">
                <span>{f.icon}</span> {f.text}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
