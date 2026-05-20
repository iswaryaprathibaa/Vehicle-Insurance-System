import React from "react";
import Navbar from "../common/Navbar";
import Banner from "./Banner";
import "../../css/About.css"
import { Timeline } from "antd";
import Footer from "../common/Footer";
import { useNavigate } from "react-router-dom";

const Home=()=>{
  let nav=useNavigate();
return(
<div>

<Navbar/>
<Banner/>
    <section className="about-section">
      <div className="about-container">
        <div className="section-header centered">
          <span className="section-tag">
            How It Works
          </span>
          <h2 className="section-title">
            Get Covered in 3 Simple Steps
          </h2>
        </div>

        <Timeline
          mode="alternate"
          items={[
            {
              children: (
                <div className="timeline-card">

                  <h3>
                    Enter Vehicle Details
                  </h3>

                  <p>
                    Provide your car's registration number and
                    basic details — takes under 60 seconds.
                  </p>

                </div>
              ),
            },

            {
              children: (
                <div className="timeline-card">

                  <h3>
                    Choose Your Plan
                  </h3>

                  <p>
                    Compare comprehensive, third-party,
                    and add-on plans tailored to your driving needs.
                  </p>

                </div>
              ),
            },

            {
              children: (
                <div className="timeline-card">

                  <h3>
                    Pay & Get Covered
                  </h3>

                  <p>
                    Pay securely online and receive your policy
                    document instantly on email and WhatsApp.
                  </p>

                </div>
              ),
            },
          ]}
        />
      </div>
    </section> 
    <section className="about-cta-section">
        <div className="about-container centered">
          <h2 className="cta-title">Ready to Protect Your Vehicle?</h2>
          <p className="cta-sub">
            Join over 2.4 million drivers who trust POLICY PRO for every journey.
          </p>
          <div className="cta-btn-row">
            <button className="cta-btn primary" onClick={()=>nav("/signup")}>Get Instant Quote</button>
            <button className="cta-btn secondary" onClick={()=>nav("/contact")}>Talk to an Expert</button>
          </div>
        </div>
      </section>
    <Footer/>  
</div>


);

};

export default Home;