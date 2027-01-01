import { Link } from "react-router-dom";

const values = [
  { number: "01", title: "Curiosity comes first", text: "We encourage questions, experiments, and the confidence to try again." },
  { number: "02", title: "Learning by creating", text: "Young learners understand ideas by turning them into projects they can share." },
  { number: "03", title: "Every learner can grow", text: "A supportive pace makes room for different interests and starting points." }
];

export default function About() {
  return (
    <section className="page-section section-container">
      <div className="page-intro">
        <span className="eyebrow">A LITTLE ABOUT US</span>
        <h1>We make room for <span>curiosity.</span></h1>
        <p>CodeKids is a learning concept built around a simple belief: every child has ideas worth creating.</p>
      </div>

      <div className="about-feature">
        <div className="about-art"><div className="about-art-card"><span>&lt; idea /&gt;</span><b>Imagine.</b><b>Build.</b><b>Share.</b><i>✦</i></div></div>
        <div className="about-copy">
          <span className="eyebrow">OUR APPROACH</span>
          <h2>Technology is a tool for imagination.</h2>
          <p>Our courses introduce programming through approachable activities and practical projects. Instead of memorizing code, learners get to explore how things work and discover what they can make.</p>
          <Link className="text-link" to="/courses">Explore the courses →</Link>
        </div>
      </div>

      <div className="values-grid">
        {values.map((value) => (
          <article className="value-card" key={value.number}>
            <span>{value.number}</span><h3>{value.title}</h3><p>{value.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}