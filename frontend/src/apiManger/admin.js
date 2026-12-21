// Purpose: Defines frontend API calls for Admin.
// Flow: Builds requests with the shared Axios instance and exports functions used by React code.

import AxiosInstances from '.';

const getCounts = async () => {
  return await AxiosInstances.get('/admin/counts');
};

const getBookingStats = async () => {
  return await AxiosInstances.get('/admin/bookings');
};

const adminApi = { getCounts, getBookingStats };
export default adminApi;
  