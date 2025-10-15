"use client";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import 'react-circular-progressbar/dist/styles.css';

export default function Programming() {
  const stats = [
    { value: 75, color: "#2eb100", text: "Improvement in lead conversion rates", delay: 900 },
    { value: 50, color: "#ff0000", text: "Revenue increase per sales person.", delay: 600 },
    { value: 24, color: "#393e95", text: "Shorter sales cycle", delay: 300 },
    { value: 27, color: "#ff8500", text: "Improvement in customer retention", delay: 0 },
  ];

  return (
    <section className="crm-programming">
      <div
        className="image-layer"
        style={{ backgroundImage: "url(/assets/images/icons/crm-bg.png)" }}
      ></div>

      <div className="container">
        <div className="sec-title center">
          <h2>CRM Programming That Gives<br />You Prompt Outcomes</h2>
        </div>

        <div className="row">
          {stats.map((stat, idx) => (
            <div key={idx} className="col-lg-3 col-md-6 col-sm-12 single-column">
              <div
                className="single-item wow slideInLeft"
                style={{ animationDelay: `${stat.delay}ms` }}
              >
                <div className="progress-box">
                  <CircularProgressbar
                    value={stat.value}
                    text={`${stat.value}%`}
                    styles={buildStyles({
                      pathColor: stat.color,
                      textColor: "#333",
                      trailColor: "#f0f0f0",
                      textSize: '16px',
                    })}
                  />
                </div>
                <div className="text">{stat.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
