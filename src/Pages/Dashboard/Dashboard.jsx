import React, { useEffect } from 'react'
import { jwtDecode } from 'jwt-decode';

const Dashboard = () => {
  const token = localStorage.getItem('authToken');
  useEffect(() => {

    try {
      const decoded = jwtDecode(token);
      // Store userId in localStorage

      if (decoded.userId) {
        localStorage.setItem('userId', decoded.userId);
      }

      // Store role
      if (decoded.role) {
        localStorage.setItem('role', decoded.role);
      }
    } catch (error) {
      console.error('Invalid token', error);
    }
  }, [token]);
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard