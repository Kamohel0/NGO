/**
 * authService – thin wrapper around AuthContext actions.
 * Provides a single place to swap in real API calls later.
 */

/**
 * In a production app these functions would call a real backend:
 *   POST /api/auth/login
 *   POST /api/auth/register
 *   POST /api/auth/logout
 *
 * For now the logic lives in AuthContext, so these are pass-through helpers.
 */

export const ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin',
};

/** Returns the home route for a given role */
export const getHomeRoute = (role) => {
  switch (role) {
    case ROLES.STUDENT: return '/student/dashboard';
    case ROLES.TEACHER: return '/teacher/dashboard';
    case ROLES.ADMIN:   return '/admin/dashboard';
    default:            return '/login';
  }
};
