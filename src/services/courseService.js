/**
 * courseService – helper functions for course-related data operations.
 * Currently operates on local DataContext; swap out for real API calls later.
 */

/** Returns all courses for a given teacher ID */
export const getCoursesByTeacher = (courses, teacherId) =>
  courses.filter((c) => c.teacherId === teacherId);

/** Returns all courses a student is enrolled in */
export const getCoursesByStudent = (courses, studentId) =>
  courses.filter((c) => c.enrolledStudents.includes(studentId));

/** Returns all assignments for a given course */
export const getAssignmentsByCourse = (assignments, courseId) =>
  assignments.filter((a) => a.courseId === courseId);

/** Returns all submissions for a specific student */
export const getStudentSubmissions = (assignments, studentId) => {
  const result = [];
  assignments.forEach((a) => {
    const sub = a.submissions.find((s) => s.studentId === studentId);
    if (sub) result.push({ assignment: a, submission: sub });
  });
  return result;
};
