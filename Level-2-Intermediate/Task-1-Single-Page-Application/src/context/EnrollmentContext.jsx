import { createContext, useContext, useMemo, useState } from "react";

const EnrollmentContext = createContext(null);

export function EnrollmentProvider({ children }) {
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  function toggleEnrollment(courseId) {
    setEnrolledCourses((current) =>
      current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId]
    );
  }

  const value = useMemo(
    () => ({ enrolledCourses, toggleEnrollment }),
    [enrolledCourses]
  );

  return (
    <EnrollmentContext.Provider value={value}>
      {children}
    </EnrollmentContext.Provider>
  );
}

export function useEnrollments() {
  const context = useContext(EnrollmentContext);

  if (!context) {
    throw new Error("useEnrollments must be used inside EnrollmentProvider");
  }

  return context;
}