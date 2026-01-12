import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import worldMap from "../assets/world-map.png";
import users from "../assets/users.svg";
import rating from "../assets/rating.svg";
import live from "../assets/live.svg";
import globe from "../assets/globe.svg";

gsap.registerPlugin(ScrollTrigger);

const InternationalSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      ".blob",
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      }
    );
  }, []);

  return (
    <section className="international-section" ref={sectionRef}>
      <div className="container text-center">
        <h1 className="section-title">Internationally Acclaimed</h1>

        <div className="map-wrapper">
          {/* Desktop Map */}
          <img src={worldMap} className="world-map desktop-map" />

          {/* Stats */}
          <div className="stats-grid">
            <div className="blob yellow">
              <img src={users} />
              <h3>25K+</h3>
              <p>Confident Communicators</p>
            </div>

            <div className="blob dark">
              <img src={rating} />
              <h3>4.8/5</h3>
              <p>Global Rating</p>
            </div>

            <div className="blob dark">
              <img src={live} />
              <h3>50K+</h3>
              <p>Monthly Live Classes</p>
            </div>

            <div className="blob yellow">
              <img src={globe} />
              <h3>15+</h3>
              <p>Countries</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InternationalSection;
