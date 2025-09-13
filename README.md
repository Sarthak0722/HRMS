# HRMS - Human Resource Management System

A modern microservices-based HR management system built with Node.js, Express, TypeScript, and React.

## Architecture

This project follows a microservices architecture with the following components:

- **Frontend**: React + TypeScript application
- **Auth Service**: User authentication and authorization
- **HR Service**: Department management
- **Employee Service**: Employee management
- **Shared Package**: Common types and utilities
- **PostgreSQL**: Database for all services

## Project Structure

```
hrms/
├── frontend/                 # React frontend application
├── services/
│   ├── auth-service/        # Authentication microservice
│   ├── hr-service/          # HR management microservice
│   └── employee-service/    # Employee management microservice
├── shared/                  # Shared types and utilities
├── docker-compose.yml       # Docker orchestration
├── init-db.sql             # Database initialization
└── package.json            # Root package.json with workspaces
```

## Prerequisites

- Node.js 18+ 
- pnpm 8+ (recommended) or npm
- Docker and Docker Compose (for containerized deployment)
- PostgreSQL 15+ (for local development)

## Quick Start with Docker

1. **Clone and setup**:
   ```bash
   git clone <repository-url>
   cd hrms
   ```

2. **Start all services with Docker**:
   ```bash
   docker-compose up -d
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Auth Service: http://localhost:3001
   - HR Service: http://localhost:3002
   - Employee Service: http://localhost:3003

## Local Development Setup

### 1. Install Dependencies

```bash
# Install root dependencies
pnpm install

# Or with npm
npm install
```

### 2. Database Setup

Start PostgreSQL and create the required databases:

```sql
-- Connect to PostgreSQL and run:
CREATE DATABASE hrms_auth;
CREATE DATABASE hrms_hr;
CREATE DATABASE hrms_employee;
```

### 3. Environment Configuration

Copy environment files and configure:

```bash
# Auth Service
cp services/auth-service/env.example services/auth-service/.env

# HR Service  
cp services/hr-service/env.example services/hr-service/.env

# Employee Service
cp services/employee-service/env.example services/employee-service/.env
```

Update the `.env` files with your database credentials.

### 4. Start Services

**Option A: Start all services at once**
```bash
pnpm run dev
```

**Option B: Start services individually**
```bash
# Terminal 1 - Auth Service
cd services/auth-service
pnpm run dev

# Terminal 2 - HR Service  
cd services/hr-service
pnpm run dev

# Terminal 3 - Employee Service
cd services/employee-service
pnpm run dev

# Terminal 4 - Frontend
cd frontend
pnpm run dev
```

## Available Scripts

### Root Level Scripts

- `pnpm run dev` - Start all services in development mode
- `pnpm run build` - Build all services and frontend
- `pnpm run lint` - Lint all code
- `pnpm run format` - Format code with Prettier
- `pnpm run type-check` - Run TypeScript type checking
- `pnpm run docker:up` - Start all services with Docker
- `pnpm run docker:down` - Stop all Docker services

### Service Level Scripts

Each service supports:
- `pnpm run dev` - Start in development mode with hot reload
- `pnpm run build` - Build for production
- `pnpm run start` - Start production build
- `pnpm run lint` - Lint service code
- `pnpm run type-check` - TypeScript type checking

## API Endpoints

### Auth Service (Port 3001)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - User logout
- `GET /health` - Health check

### HR Service (Port 3002)
- `GET /api/departments` - List departments (paginated)
- `GET /api/departments/:id` - Get department by ID
- `POST /api/departments` - Create department
- `PUT /api/departments/:id` - Update department
- `DELETE /api/departments/:id` - Delete department
- `GET /health` - Health check

### Employee Service (Port 3003)
- `GET /api/employees` - List employees (paginated)
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee
- `GET /health` - Health check

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **PostgreSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Zod** - Schema validation

### Frontend
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **React Query** - Data fetching and caching
- **React Hook Form** - Form handling
- **Axios** - HTTP client

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **pnpm** - Package manager
- **Docker** - Containerization
- **Concurrently** - Run multiple commands

## Database Schema

### Users Table (auth-service)
- id (UUID, Primary Key)
- email (VARCHAR, Unique)
- password_hash (VARCHAR)
- first_name (VARCHAR)
- last_name (VARCHAR)
- role (ENUM: admin, hr, manager, employee)
- department (VARCHAR, Optional)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Departments Table (hr-service)
- id (UUID, Primary Key)
- name (VARCHAR)
- description (TEXT, Optional)
- manager_id (UUID, Optional)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Employees Table (employee-service)
- id (UUID, Primary Key)
- user_id (UUID, Foreign Key)
- employee_id (VARCHAR, Unique)
- department (VARCHAR)
- position (VARCHAR)
- salary (DECIMAL)
- hire_date (DATE)
- status (ENUM: active, inactive, terminated, on_leave)
- manager_id (UUID, Optional)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@hrms.com or create an issue in the repository.
