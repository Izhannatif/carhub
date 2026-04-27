import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/';

const getAccessToken = () => localStorage.getItem('accessToken');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
  },
})
apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// export const loginUser = (credentials) => apiClient.post('login/', credentials);
// export const loginUser = (username, password) => axiosInstance.post(`login/`, { username, password })
export const loginUser = async (username,password) => {
  const response = await apiClient.post('login/', { username, password });
  return response;
};
export const getUsers = () => apiClient.get('users/');

export const createUser = (userData) => apiClient.post('users/create/', userData);

export const updateUser = async (userId, userData) => {
  return axios.put(`http://localhost:8000/api/users/${userId}/update/`, userData);
};

export const deleteUser = async (userId) => {
  return axios.delete(`http://localhost:8000/api/users/${userId}/delete/`);
};

export const refreshToken = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  if (refreshToken) {
    const response = await apiClient.post('token/refresh/', { refresh: refreshToken });
    const { access } = response.data;
    localStorage.setItem('accessToken', access);
    return access;
  }
  throw new Error('Refresh token is missing');
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response && error.response.status === 401) {
      try {
        const newAccessToken = await refreshToken();
        error.config.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(error.config);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);


export const getBuyers = () => apiClient.get('buyers/');
export const createBuyer = (buyerData) => apiClient.post('buyers/create/', buyerData);
export const updateBuyer = (buyerId, buyerData) => apiClient.put(`buyers/${buyerId}/update/`, buyerData);
export const deleteBuyer = (buyerId) => apiClient.delete(`buyers/${buyerId}/delete/`);

export const getAgencies = () => apiClient.get('agency-list/');
export const getAgents = () => apiClient.get('agents-list/');
export const getAuctionHouses = () => apiClient.get('auction-houses/');


export const assignBuyers = (data) => {
  return apiClient.post('/assign-buyers/', data);
};

// Fetch buyers assigned to a specific user
export const fetchAssignedBuyers = (userId) => {
  return apiClient.get(`/agent/${userId}/buyers/`);
};

// Update an assignment
export const updateAssignment = (assignmentId, data) => {
  return apiClient.put(`/agent-buyer-assignment/${assignmentId}/update/`, data);
};

// Delete an assignment
export const deleteAssignment = (assignmentId) => {
  return apiClient.delete(`/agent-buyer-assignment/${assignmentId}/delete/`);
};


// Function to create a new Agency Document
export const createAgencyDocument = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}agency-documents/`, formData, {
      headers: {
        "Content-Type": "multipart/form-data", // Required for file uploads
      },
    });
    return response;
  } catch (error) {
    console.error("Error creating agency document:", error.response?.data || error.message);
    throw error;
  }
};

// Fetch all agency documents
export const getAgencyDocuments = () => apiClient.get('agency-documents/');
export const getAgencyDocument = (id) => apiClient.get(`agency-documents/${id}/`);

// Upload a new document
export const uploadAgencyDocument = (formData) =>
  apiClient.post('agency-documents/upload/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// Update document details
export const updateAgencyDocument = (docId, updatedData) =>
  apiClient.put(`agency-documents/${docId}/`, updatedData);

// Delete a document
export const deleteAgencyDocument = (docId) =>
  apiClient.delete(`agency-documents/${docId}/delete/`);

export const getGroupedApplicantReceivings = () => apiClient.get('applicant-receivings/grouped/');
export const createApplicantReceiving = async (formData) => {
  console.log(formData);
  try {
    const response = await axios.post(`${API_BASE_URL}applicant-receivings/create/`, formData, {
      headers: {
        "Content-Type": "multipart/form-data", // Required for file uploads
      },
    });
    return response;

  } catch (error) {
    console.error("Error creating applicant receiving:", error.response?.data || error.message);
    throw error;
  }
};
export const getApplicantReceiving = (id) => apiClient.get(`applicant-receiving/${id}/`);

export const updateApplicantReceiving = (id) => apiClient.get(`applicant-receivings/${id}/update`);
export const deleteApplicantReceivings = (id) => apiClient.delete(`applicant-receivings/${id}/delete/`);

export const getAdminRecord = (id) => axios.get(`${API_BASE_URL}admin-agency-documents/${id}/get_for_agency_document/`);

export const createAdminRecord = (data) => axios.post(`${API_BASE_URL}admin-agency-documents/`, data);

export const updateAdminRecord = (id, data) => axios.put(`${API_BASE_URL}admin-agency-documents/${id}/`, data);

export const getAdminAgencyDocuments = () => axios.get(`${API_BASE_URL}admin-agency-documents/`);

export const createAdminAgencyDocument = (data) => axios.post(`${API_BASE_URL}admin-agency-documents/create_for_agency_document/`, data);

export const updateAdminAgencyDocument = (id, data) => axios.put(`${API_BASE_URL}admin-agency-documents/${id}/`, data);

export const deleteAdminAgencyDocument = (id) => axios.delete(`${API_BASE_URL}admin-agency-documents/${id}/`);


export const getApplicantPayable = (id) => axios.get(`${API_BASE_URL}applicant-payables/${id}/`);

export const getGroupedApplicantPayables = () => axios.get(`${API_BASE_URL}payables/grouped/`);
export const createApplicantPayable = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}applicant-payables/`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response;
  } catch (error) {
    console.error("Error creating applicant payable:", error.response?.data || error.message);
    throw error;
  }
};
export const updateApplicantPayable = (id, formData) => axios.put(`${API_BASE_URL}applicant-payables/${id}/`, formData);
export const deleteApplicantPayable = (id) => axios.delete(`${API_BASE_URL}applicant-payables/${id}/`);


export const getIncomeExpenseSummary = (startDate, endDate) =>
  axios.get(`${API_BASE_URL}income-expense-summary/?start_date=${startDate}&end_date=${endDate}`);

export const createExpense = (data) => axios.post(`${API_BASE_URL}expenses/`, data);
export const updateExpense = (id, data) => axios.put(`${API_BASE_URL}expenses/${id}/`, data);
export const deleteExpense = (id) => axios.delete(`${API_BASE_URL}expenses/${id}/`);

export const getPayrollData = async (startDate, endDate) => {
  const response = await axios.get(`${API_BASE_URL}payroll/`, {
    params: { start_date: startDate, end_date: endDate }
  });
  return response.data;
};

export const generatePayroll = async (year, month) => {
  const response = await axios.post(`${API_BASE_URL}payroll/generate/`, { year, month });
  return response;
};

// export const getUserSalaries = async () => {
//   const response = await axios.get(`${API_BASE_URL}user-salaries/`)
//   return response.data
// }

// export const getUserSalaries = async () => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}user-salaries/`)
//     return Array.isArray(response.data) ? response.data : []
//   } catch (error) {
//     console.error("Error fetching user salaries:", error)
//     return []
//   }
// }

// export const updateUserSalary = async (userId, data) => {
//   const response = await axios.patch(`${API_BASE_URL}user-salaries/${userId}/`, data)
//   return response.data
// }

// export const addUserSalary = async (data) => {
//   const response = await axios.post(`${API_BASE_URL}user-salaries/`, data)
//   return response.data
// }


// export const getUsersTypeUser = async () => {
//   try {
//     const response = await axios.get(`${API_BASE_URL}get-users/user/`)
//     return Array.isArray(response.data) ? response.data : []
//   } catch (error) {
//     console.error("Error fetching users:", error)
//     return []
//   }
// }


export const getAssignedBuyers = (userId) => apiClient.get(`agent/${userId}/buyers/`)
export const clockIn = (location) => axiosInstance.post(`attendance/clock_in/`, { location })
export const clockOut = (location) => axiosInstance.post(`attendance/clock_out/`, { location })
export const getAttendanceLog = (startDate, endDate) =>
  apiClient.get(`attendance/`, { params: { start_date: startDate, end_date: endDate } })
// export const getPayrollData = (startDate, endDate) =>
//   axiosInstance.get(`payroll/`, { params: { start_date: startDate, end_date: endDate } })



export const getUserSalaries = async () => {
  const response = await axios.get(`${API_BASE_URL}user-salaries/`)
  return response.data
}

export const updateUserSalary = async (userId, data) => {
  const response = await axios.patch(`${API_BASE_URL}user-salaries/${userId}/`, data)
  return response.data
}

export const addUserSalary = async (data) => {
  const response = await axios.post(`${API_BASE_URL}user-salaries/`, data)
  return response.data
}

export const getUsersTypeUser = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}get-users/user/`)
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error("Error fetching users:", error)
    return []
  }
}