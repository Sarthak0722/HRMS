import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { departmentApi } from '../services/api'
import { Department } from 'shared'

export const Departments: React.FC = () => {
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null)
  const queryClient = useQueryClient()

  const { data, isLoading, error } = useQuery(
    ['departments', page],
    () => departmentApi.getDepartments(page, 10)
  )

  const deleteMutation = useMutation(departmentApi.deleteDepartment, {
    onSuccess: () => {
      queryClient.invalidateQueries(['departments'])
    }
  })

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await deleteMutation.mutateAsync(id)
      } catch (error) {
        console.error('Delete failed:', error)
      }
    }
  }

  const handleEdit = (department: Department) => {
    setEditingDepartment(department)
    setShowForm(true)
  }

  if (isLoading) return <div className="loading">Loading departments...</div>
  if (error) return <div className="error">Failed to load departments</div>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937' }}>Departments</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingDepartment(null)
            setShowForm(true)
          }}
        >
          Add Department
        </button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Manager ID</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data?.data.data?.map((department) => (
              <tr key={department.id}>
                <td>{department.name}</td>
                <td>{department.description || '-'}</td>
                <td>{department.managerId || '-'}</td>
                <td>{new Date(department.createdAt).toLocaleDateString()}</td>
                <td>
                  <button
                    className="btn btn-secondary"
                    style={{ marginRight: '8px', fontSize: '12px', padding: '4px 8px' }}
                    onClick={() => handleEdit(department)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger"
                    style={{ fontSize: '12px', padding: '4px 8px' }}
                    onClick={() => handleDelete(department.id)}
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
        <DepartmentForm
          department={editingDepartment}
          onClose={() => {
            setShowForm(false)
            setEditingDepartment(null)
          }}
        />
      )}
    </div>
  )
}

interface DepartmentFormProps {
  department?: Department | null
  onClose: () => void
}

const DepartmentForm: React.FC<DepartmentFormProps> = ({ department, onClose }) => {
  const [formData, setFormData] = useState({
    name: department?.name || '',
    description: department?.description || '',
    managerId: department?.managerId || ''
  })

  const queryClient = useQueryClient()

  const createMutation = useMutation(departmentApi.createDepartment, {
    onSuccess: () => {
      queryClient.invalidateQueries(['departments'])
      onClose()
    }
  })

  const updateMutation = useMutation(
    (data: Partial<Department>) => departmentApi.updateDepartment(department!.id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['departments'])
        onClose()
      }
    }
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (department) {
        await updateMutation.mutateAsync(formData)
      } else {
        await createMutation.mutateAsync(formData as any)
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
          {department ? 'Edit Department' : 'Add Department'}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-input"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-input"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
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
