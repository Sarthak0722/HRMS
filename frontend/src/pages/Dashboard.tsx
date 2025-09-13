import { useAuth } from '../contexts/AuthContext'

export const Dashboard: React.FC = () => {
  const { user } = useAuth()

  const stats = [
    {
      title: 'Total Employees',
      value: '25',
      color: '#007bff'
    },
    {
      title: 'Total Departments',
      value: '8',
      color: '#28a745'
    },
    {
      title: 'Active Employees',
      value: '23',
      color: '#17a2b8'
    },
    {
      title: 'On Leave',
      value: '2',
      color: '#ffc107'
    }
  ]

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ color: '#1f2937', marginBottom: '8px' }}>Welcome back, {user?.firstName}!</h1>
        <p style={{ color: '#6b7280' }}>Here's what's happening in your HRMS today.</p>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        {stats.map((stat, index) => (
          <div key={index} className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ color: stat.color, fontSize: '32px', marginBottom: '8px' }}>
              {stat.value}
            </h3>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>{stat.title}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn btn-primary" style={{ width: '100%', textAlign: 'left' }}>
              Add New Employee
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', textAlign: 'left' }}>
              View Leave Requests
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', textAlign: 'left' }}>
              Generate Reports
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Recent Activity</h3>
          <div>
            <div style={{ padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <p style={{ fontWeight: '500', color: '#1f2937' }}>New employee registered</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>John Doe joined as Software Engineer</p>
            </div>
            <div style={{ padding: '12px 0', borderBottom: '1px solid #e5e7eb' }}>
              <p style={{ fontWeight: '500', color: '#1f2937' }}>Leave request approved</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>Jane Smith's vacation request</p>
            </div>
            <div style={{ padding: '12px 0' }}>
              <p style={{ fontWeight: '500', color: '#1f2937' }}>Department updated</p>
              <p style={{ fontSize: '14px', color: '#6b7280' }}>Engineering team structure changed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
