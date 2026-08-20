export const extractError = (error, fallback = 'Something went wrong') => {
  const message = error?.response?.data?.message;
  if (message) return message;
  if (error?.code === 'ECONNABORTED') return 'Request timed out. Please try again.';
  if (error?.message === 'Network Error') return 'Cannot connect to the server. Please ensure the backend is running.';
  return fallback;
};
