import { useState } from 'react'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)

  const handleLogin = () => {
    setIsLoggedIn(true)
    setUser({ firstName: 'Admin', lastName: 'User', role: 'admin' })
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUser(null)
  }

  if (!isLoggedIn) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      }}>
        <div style={{ 
          background: 'white', 
          padding: '40px', 
          borderRadius: '8px', 
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          width: '400px',
          maxWidth: '90vw'
        }}>
          <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
            HRMS Login
          </h1>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email</label>
            <input 
              type="email" 
              placeholder="admin@hrms.com"
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Password</label>
            <input 
              type="password" 
              placeholder="password123"
              style={{ 
                width: '100%', 
                padding: '10px', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>
          
          <button 
            onClick={handleLogin}
            style={{ 
              width: '100%', 
              padding: '12px', 
              backgroundColor: '#007bff', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
          
          <div style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>
            <p>Demo credentials:</p>
            <p>Email: admin@hrms.com</p>
            <p>Password: password123</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <nav style={{ 
        backgroundColor: 'white', 
        padding: '0 20px', 
        borderBottom: '1px solid #e5e7eb',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937' }}>HRMS</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ color: '#6b7280' }}>
            Welcome, {user?.firstName} {user?.lastName}
          </span>
          <button
            onClick={handleLogout}
            style={{
              padding: '6px 12px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </nav>
      
      <main style={{ padding: '24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ marginBottom: '24px', color: '#1f2937' }}>
            Welcome back, {user?.firstName}!
          </h1>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '24px', 
            marginBottom: '32px' 
          }}>
            <div style={{ 
              background: 'white', 
              padding: '24px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#007bff', fontSize: '32px', marginBottom: '8px' }}>25</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Total Employees</p>
            </div>
            
            <div style={{ 
              background: 'white', 
              padding: '24px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#28a745', fontSize: '32px', marginBottom: '8px' }}>8</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Departments</p>
            </div>
            
            <div style={{ 
              background: 'white', 
              padding: '24px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#17a2b8', fontSize: '32px', marginBottom: '8px' }}>23</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>Active Employees</p>
            </div>
            
            <div style={{ 
              background: 'white', 
              padding: '24px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              textAlign: 'center'
            }}>
              <h3 style={{ color: '#ffc107', fontSize: '32px', marginBottom: '8px' }}>2</h3>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>On Leave</p>
            </div>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
            gap: '24px' 
          }}>
            <div style={{ 
              background: 'white', 
              padding: '24px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}>
              <h3 style={{ marginBottom: '16px', color: '#1f2937' }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button style={{ 
                  width: '100%', 
                  padding: '12px', 
                  backgroundColor: '#007bff', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>
                  Add New Employee
                </button>
                <button style={{ 
                  width: '100%', 
                  padding: '12px', 
                  backgroundColor: '#6c757d', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>
                  View Leave Requests
                </button>
              </div>
            </div>
            
            <div style={{ 
              background: 'white', 
              padding: '24px', 
              borderRadius: '8px', 
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}>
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
      </main>
    </div>
  )
}

export default App
