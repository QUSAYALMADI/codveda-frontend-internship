import { Link } from "react-router-dom";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";

export default function Home() {
  return (
    <>
      <section className="hero section-container">
        <div className="hero-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A brighter way to learn</span>
          <h1>Big ideas start with <span>a little code.</span></h1>
          <p className="hero-description">
            Give curious minds the tools to create, experiment, and bring their ideas to life.
            Learning to code can be an adventure.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/courses">Explore courses <span aria-hidden="true">→</span></Link>
            <Link className="text-link" to="/about">Discover CodeKids</Link>
          </div>
          <div className="hero-note">
            <span className="note-avatars"><i> C </i><i> K </i><i> + </i></span>
            <span>Made for curious young creators</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Decorative coding illustration">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="floating-tag tag-top">CREATE</div>
          <div className="code-window">
            <div className="window-bar"><span /><span /><span /><b>my-first-project.js</b></div>
            <div className="code-lines">
              <p><em>const</em> <strong>idea</strong> = <i>"something amazing"</i>;</p>
              <p><em>function</em> <strong>create</strong>() {"{"}</p>
              <p className="indent">learn();</p>
              <p className="indent">build(idea);</p>
              <p className="indent">haveFun();</p>
              <p>{"}"}</p>
              <p className="run-line">create(); <span>▸</span></p>
            </div>
          </div>
          <div className="floating-tag tag-bottom">✦ KEEP EXPLORING</div>
          <div className="spark spark-one">✳</div>
          <div className="spark spark-two">✦</div>
        </div>
      </section>

      <section className="benefits section-container">
        <div className="benefit"><span className="benefit-icon lavender">✳</span><div><b>Learn by doing</b><small>Hands-on projects from day one</small></div></div>
        <div className="benefit"><span className="benefit-icon mint">⌘</span><div><b>Build confidence</b><small>Progress at your own pace</small></div></div>
        <div className="benefit"><span className="benefit-icon peach">♡</span><div><b>Enjoy the journey</b><small>Make learning feel like play</small></div></div>
      </section>

      <section className="section-container featured-section">
        <div className="section-heading">
          <div><span className="eyebrow">PICK YOUR PATH</span><h2>Start with something fun.</h2><p>Explore a few ways to begin your creative journey.</p></div>
          <Link className="text-link" to="/courses">View all courses →</Link>
        </div>
        <div className="course-grid">
          {courses.slice(0, 3).map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      </section>

      <section className="closing-cta section-container">
        <div><span className="eyebrow">YOUR NEXT ADVENTURE</span><h2>Ready to make something awesome?</h2><p>Choose a course and turn your curiosity into creativity.</p></div>
        <Link className="button button-light" to="/courses">Find your course <span aria-hidden="true">→</span></Link>
      </section>
    </>
  );
}