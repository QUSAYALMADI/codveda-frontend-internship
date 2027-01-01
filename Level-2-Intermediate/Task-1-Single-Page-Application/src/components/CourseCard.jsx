import { useEnrollments } from "../context/EnrollmentContext";

export default function CourseCard({ course }) {
  const { enrolledCourses, toggleEnrollment } = useEnrollments();
  const isEnrolled = enrolledCourses.includes(course.id);

  return (
    <article className="course-card">
      <div className={`course-art ${course.color}`}>
        <span className="course-symbol">{course.icon}</span>
        <span className="course-level">{course.level}</span>
      </div>
      <div className="course-content">
        <div className="course-meta">
          <span>{course.category}</span>
          <span>{course.duration}</span>
        </div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <div className="course-bottom">
          <span className="age-label">{course.age}</span>
          <button
            className={isEnrolled ? "button button-enrolled" : "button button-small"}
            type="button"
            onClick={() => toggleEnrollment(course.id)}
            aria-pressed={isEnrolled}
          >
            {isEnrolled ? "Enrolled ✓" : "Join course"}
          </button>
        </div>
      </div>
    </article>
  );
}