import axios from 'axios'
import { LoginRequest, LoginResponse, ApiResponse, PaginatedResponse, Employee, Department } from 'shared'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authApi = {
  login: (credentials: LoginRequest): Promise<{ data: LoginResponse }> =>
    api.post('/api/auth/login', credentials),
  register: (userData: any): Promise<{ data: LoginResponse }> =>
    api.post('/api/auth/register', userData),
  logout: (): Promise<{ data: ApiResponse }> =>
    api.post('/api/auth/logout'),
}

export const employeeApi = {
  getEmployees: (page = 1, limit = 10): Promise<{ data: PaginatedResponse<Employee> }> =>
    api.get(`/api/employees?page=${page}&limit=${limit}`),
  getEmployee: (id: string): Promise<{ data: ApiResponse<Employee> }> =>
    api.get(`/api/employees/${id}`),
  createEmployee: (employee: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ data: ApiResponse<Employee> }> =>
    api.post('/api/employees', employee),
  updateEmployee: (id: string, employee: Partial<Employee>): Promise<{ data: ApiResponse<Employee> }> =>
    api.put(`/api/employees/${id}`, employee),
  deleteEmployee: (id: string): Promise<{ data: ApiResponse }> =>
    api.delete(`/api/employees/${id}`),
}

export const departmentApi = {
  getDepartments: (page = 1, limit = 10): Promise<{ data: PaginatedResponse<Department> }> =>
    api.get(`/api/departments?page=${page}&limit=${limit}`),
  getDepartment: (id: string): Promise<{ data: ApiResponse<Department> }> =>
    api.get(`/api/departments/${id}`),
  createDepartment: (department: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ data: ApiResponse<Department> }> =>
    api.post('/api/departments', department),
  updateDepartment: (id: string, department: Partial<Department>): Promise<{ data: ApiResponse<Department> }> =>
    api.put(`/api/departments/${id}`, department),
  deleteDepartment: (id: string): Promise<{ data: ApiResponse }> =>
    api.delete(`/api/departments/${id}`),
}
