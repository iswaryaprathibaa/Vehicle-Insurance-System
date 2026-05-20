import "../../css/About.css";
import Footer from "../common/Footer";
import Navbar from "../common/Navbar";

const About = () => {

  return (
    <>
      <Navbar />

    
      <div className="hero-section">
        <h1 className="hero-title">About Our Vehicle Insurance</h1>
        <p className="hero-description">
          Committed to providing comprehensive, reliable, and innovative vehicle
          insurance solutions
        </p>
      </div>

      
      <section className="about-section">
        <div className="about-container">
          <div className="about-grid two-col">
            <div className="about-text-block">
              <span className="section-tag">Who We Are</span>
              <h2 className="section-title">
                Trusted Auto Insurance Platform
              </h2>
              <p className="section-body">
                POLICYPRO is a next-generation automobile insurance company
                built for modern drivers. Founded with a mission to simplify
                vehicle protection, we combine smart technology with
                personalised service to deliver coverage that truly works for
                you. Our platform is designed to make insurance faster, smarter, and
  more customer-friendly. With seamless digital policy management,
  quick renewals, and AI-powered risk assessment, we ensure every
  customer receives reliable protection without unnecessary
  complexity.
              </p>
              <p className="section-body">
                From first-time car owners to fleet managers, we protect every
                journey with transparent policies, instant claims, and 24/7
                support — because your peace of mind matters more than fine
                print. At POLICY PRO, we believe insurance should do more than just
  provide coverage — it should build confidence. That’s why we
  focus on transparency, affordability, and dependable support to
  help drivers stay protected at every stage of their journey.
              </p>
            </div>
             <div className="about-image-box">

    <img
      src="/aboutimg.png"
      alt="Vehicle Insurance"
      className="about-image"
    />

  </div>
          </div>
        </div>
      </section>

     
      <section className="about-section alt-bg">
        <div className="about-container">
          <div className="about-grid two-col">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To make quality vehicle insurance accessible, affordable, and
                effortless for every Indian driver — backed by technology that
                understands your unique journey.
              </p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">🔭</div>
              <h3>Our Vision</h3>
              <p>
                To become India's most trusted intelligent insurance platform —
                where every claim is honoured, every policy is clear, and every
                customer feels genuinely protected.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <div className="section-header centered">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">Insurance Built Around You</h2>
            <p className="section-body muted">
              We rethought vehicle insurance from the ground up so you get
              better coverage with less effort.
            </p>
          </div>
          <div className="about-grid three-col features-grid">
            {[
              {
                icon: "⚡",
                title: "Instant Policy",
                body: "Get fully insured in under 3 minutes — no paperwork, no waiting.",
              },
              {
                icon: "🛡️",
                title: "360° Coverage",
                body: "Comprehensive protection against accidents, theft, natural calamities, and third-party liability.",
              },
              {
                icon: "📱",
                title: "Cashless Claims",
                body: "Settle claims at 5,000+ authorised garages across India with zero hassle.",
              },
              {
                icon: "🤖",
                title: "AI Risk Engine",
                body: "Our smart engine analyses your driving profile to offer personalised premiums and real-time alerts.",
              },
              {
                icon: "💰",
                title: "Zero Hidden Fees",
                body: "Transparent pricing with no surprise charges — what you see is what you pay.",
              },
              {
                icon: "🔔",
                title: "Renewal Reminders",
                body: "Never miss a renewal with automated reminders and one-click policy extension.",
              },
            ].map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h4 className="feature-title">{f.title}</h4>
                <p className="feature-body">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="about-section alt-bg">
        <div className="about-container">
          <div className="section-header centered">
            <span className="section-tag">Our Values</span>
            <h2 className="section-title">What Drives Everything We Do</h2>
          </div>
          <div className="about-grid three-col">
            {[
              {
                title: "Transparency",
                body: "Every policy, every clause, every premium — explained in plain language. No surprises, ever.",
                color: "blue",
              },
              {
                title: "Innovation",
                body: "We leverage AI, telematics, and real-time data to make insurance smarter and fairer for every driver.",
                color: "gold",
              },
              {
                title: "Trust",
                body: "Over 15 years of honouring claims with speed and integrity. Your trust is the foundation we build on.",
                color: "blue",
              },
            ].map((v) => (
              <div className={`value-card value-${v.color}`} key={v.title}>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-body">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     <Footer/>
     
      
    </>
  );
};

export default About;