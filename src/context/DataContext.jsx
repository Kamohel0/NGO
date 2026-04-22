/**
 * DataContext – global state for courses, assignments, and users.
 * Wraps the dummy data so any component can read/update it reactively.
 */
import React, { createContext, useContext, useState } from 'react';
import {
  courses as initialCourses,
  assignments as initialAssignments,
  users as initialUsers,
} from '../data/dummyData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [courses, setCourses] = useState(initialCourses);
  const [assignments, setAssignments] = useState(initialAssignments);
  const [userList, setUserList] = useState(initialUsers);

  // ── Course helpers ────────────────────────────────────────────────────────

  const addCourse = (course) => {
    const newCourse = { ...course, id: Date.now(), enrolledStudents: [], modules: [] };
    setCourses((prev) => [...prev, newCourse]);
    return newCourse;
  };

  const updateCourse = (id, updates) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const addCourseResource = (courseId, resource) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, resources: [...(c.resources || []), { ...resource, id: 'r' + Date.now() }] }
          : c
      )
    );
  };

  const deleteCourseResource = (courseId, resourceId) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, resources: (c.resources || []).filter((r) => r.id !== resourceId) }
          : c
      )
    );
  };

  const enrollStudent = (courseId, studentId) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId && !c.enrolledStudents.includes(studentId)
          ? { ...c, enrolledStudents: [...c.enrolledStudents, studentId] }
          : c
      )
    );
  };

  // ── Assignment helpers ────────────────────────────────────────────────────

  const addAssignment = (assignment) => {
    const newAssignment = { ...assignment, id: Date.now(), submissions: [] };
    setAssignments((prev) => [...prev, newAssignment]);
  };

  const submitAssignment = (assignmentId, studentId, fileUrl) => {
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id !== assignmentId) return a;
        // Prevent duplicate submissions
        const existing = a.submissions.find((s) => s.studentId === studentId);
        if (existing) return a;
        return {
          ...a,
          submissions: [
            ...a.submissions,
            { studentId, submittedAt: new Date().toISOString().split('T')[0], fileUrl, grade: null, feedback: null },
          ],
        };
      })
    );
  };

  const gradeSubmission = (assignmentId, studentId, grade, feedback) => {
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id !== assignmentId) return a;
        return {
          ...a,
          submissions: a.submissions.map((s) =>
            s.studentId === studentId ? { ...s, grade, feedback } : s
          ),
        };
      })
    );
  };

  // ── User helpers (admin) ──────────────────────────────────────────────────

  const addUser = (user) => {
    const newUser = {
      ...user,
      id: Date.now(),
      avatar: user.name.split(' ').map((n) => n[0]).join('').toUpperCase(),
      joinedAt: new Date().toISOString().split('T')[0],
      enrolledCourses: [],
    };
    setUserList((prev) => [...prev, newUser]);
  };

  const updateUser = (id, updates) => {
    setUserList((prev) => prev.map((u) => (u.id === id ? { ...u, ...updates } : u)));
  };

  const deleteUser = (id) => {
    setUserList((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        courses,
        assignments,
        userList,
        addCourse,
        updateCourse,
        deleteCourse,
        addCourseResource,
        deleteCourseResource,
        enrollStudent,
        addAssignment,
        submitAssignment,
        gradeSubmission,
        addUser,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside <DataProvider>');
  return ctx;
}
