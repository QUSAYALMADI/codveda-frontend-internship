import { useMemo, useState } from "react";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";
import { useEnrollments } from "../context/EnrollmentContext";

const filters = ["All", "Beginner", "Intermediate"];

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const { enrolledCourses } = useEnrollments();

  const visibleCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesLevel = activeFilter === "All" || course.level === activeFilter;
      const query = search.trim().toLowerCase();
      const matchesSearch = !query ||
        course.title.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);
      return matchesLevel && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <section className="page-section section-container">
      <div className="page-intro">
        <span className="eyebrow">THE COURSE LIBRARY</span>
        <h1>Find your next <span>big idea.</span></h1>
        <p>Choose a starting point, learn something new, and make it your own.</p>
      </div>

      <div className="course-toolbar">
        <div className="filter-group" aria-label="Filter courses">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              className={activeFilter === filter ? "filter-button selected" : "filter-button"}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search courses"
            aria-label="Search courses"
          />
        </label>
      </div>

      <p className="results-line">
        Showing {visibleCourses.length} {visibleCourses.length === 1 ? "course" : "courses"}
        <span>{enrolledCourses.length} joined</span>
      </p>

      {visibleCourses.length ? (
        <div className="course-grid">
          {visibleCourses.map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      ) : (
        <div className="empty-state"><span>⌕</span><h2>No courses found</h2><p>Try another search term or filter.</p></div>
      )}
    </section>
  );
}