import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { employeeApi } from '../services/api'
import { Employee, EmployeeStatus } from 'shared'

export const Employees: React.FC = () => {
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const queryClient = useQueryClient()

  const { data, isLoading, error } = useQuery(
    ['employees', page],
    () => employeeApi.getEmployees(page, 10)
  )

  const deleteMutation = useMutation(employeeApi.deleteEmployee, {
    onSuccess: () => {
      queryClient.invalidateQueries(['employees'])
    }
  })

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteMutation.mutateAsync(id)
      } catch (error) {
        console.error('Delete failed:', error)
      }
    }
  }

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee)
    setShowForm(true)
  }

  if (isLoading) return <div className="loading">Loading employees...</div>
  if (error) return <div className="error">Failed to load employees</div>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937' }}>Employees</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingEmployee(null)
            setShowForm(true)
          }}
        >
          Add Employee
        </button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Department</th>
              <th>Position</th>
              <th>Salary</th>
              <th>Status</th>
              <th>Hire Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.data.data?.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.employeeId}</td>
                <td>{employee.department}</td>
                <td>{employee.position}</td>
                <td>${employee.salary.toLocaleString()}</td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor: employee.status === 'active' ? '#d4edda' : '#f8d7da',
                    color: employee.status === 'active' ? '#155724' : '#721c24'
                  }}>
                    {employee.status}
                  </span>
                </td>
                <td>{new Date(employee.hireDate).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    style={{ marginRight: '8px', fontSize: '12px', padding: '4px 8px' }}
                    onClick={() => handleEdit(employee)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{ fontSize: '12px', padding: '4px 8px' }}
                    onClick={() => handleDelete(employee.id)}
                    disabled={deleteMutation.isLoading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data && data.data.pagination.totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '24px', gap: '8px' }}>
            <button
              className="btn btn-secondary"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            <span style={{ display: 'flex', alignItems: 'center', padding: '0 16px' }}>
              Page {page} of {data.data.pagination.totalPages}
            </span>
            <button
              className="btn btn-secondary"
              disabled={page === data.data.pagination.totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          onClose={() => {
            setShowForm(false)
            setEditingEmployee(null)
          }}
        />
      )}
    </div>
  )
}

interface EmployeeFormProps {
  employee?: Employee | null
  onClose: () => void
}

const EmployeeForm: React.FC<EmployeeFormProps> = ({ employee, onClose }) => {
  const [formData, setFormData] = useState({
    userId: employee?.userId || '',
    employeeId: employee?.employeeId || '',
    department: employee?.department || '',
    position: employee?.position || '',
    salary: employee?.salary || 0,
    hireDate: employee?.hireDate ? new Date(employee.hireDate).toISOString().split('T')[0] : '',
    status: employee?.status || 'active' as EmployeeStatus,
    managerId: employee?.managerId || ''
  })

  const queryClient = useQueryClient()

  const createMutation = useMutation(employeeApi.createEmployee, {
    onSuccess: () => {
      queryClient.invalidateQueries(['employees'])
      onClose()
    }
  })

  const updateMutation = useMutation(
    (data: Partial<Employee>) => employeeApi.updateEmployee(employee!.id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['employees'])
        onClose()
      }
    }
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (employee) {
        await updateMutation.mutateAsync({
          ...formData,
          hireDate: new Date(formData.hireDate)
        })
      } else {
        await createMutation.mutateAsync({
          ...formData,
          hireDate: new Date(formData.hireDate)
        } as any)
      }
    } catch (error) {
      console.error('Form submission failed:', error)
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="card" style={{ width: '500px', maxWidth: '90vw', maxHeight: '90vh', overflow: 'auto' }}>
        <h3 style={{ marginBottom: '24px', color: '#1f2937' }}>
          {employee ? 'Edit Employee' : 'Add Employee'}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">User ID</label>
            <input
              type="text"
              className="form-input"
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Employee ID</label>
            <input
              type="text"
              className="form-input"
              value={formData.employeeId}
              onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Department</label>
            <input
              type="text"
              className="form-input"
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Position</label>
            <input
              type="text"
              className="form-input"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Salary</label>
            <input
              type="number"
              className="form-input"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: parseFloat(e.target.value) })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Hire Date</label>
            <input
              type="date"
              className="form-input"
              value={formData.hireDate}
              onChange={(e) => setFormData({ ...formData, hireDate: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              className="form-input"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value as EmployeeStatus })}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="terminated">Terminated</option>
              <option value="on_leave">On Leave</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Manager ID (Optional)</label>
            <input
              type="text"
              className="form-input"
              value={formData.managerId}
              onChange={(e) => setFormData({ ...formData, managerId: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={createMutation.isLoading || updateMutation.isLoading}
            >
              {createMutation.isLoading || updateMutation.isLoading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
