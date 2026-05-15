# Building Services Group (BSG) — Digital Platform

## Architecture Overview

```
bsg/
├── server/          # Django REST API
│   ├── apps/
│   │   ├── clients/     # Client management
│   │   ├── leads/       # Lead capture + scoring
│   │   ├── projects/    # Project + milestone tracking
│   │   ├── staff/       # Staff + RBAC
│   │   └── dashboard/   # Overview metrics
│   ├── middleware/      # Request logger
│   ├── server/          # Django settings + urls
│   ├── seed.py          # Sample data
│   └── requirements.txt
└── client/          # Next.js frontend (see below)
```

---

## Backend Setup (Django + MySQL)

### 1. Prerequisites
- Python 3.10+
- MySQL 8.0+
- pip

### 2. Create MySQL database
```sql
CREATE DATABASE bsg_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'bsg_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON bsg_db.* TO 'bsg_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Install Python dependencies
```bash
cd server
pip install -r requirements.txt
```

### 4. Configure environment
Create a `.env` file in `/server/`:
```env
SECRET_KEY=your-secret-key-here
DEBUG=True
DB_NAME=bsg_db
DB_USER=bsg_user
DB_PASSWORD=your_password
DB_HOST=127.0.0.1
DB_PORT=3306
ALLOWED_HOSTS=localhost,127.0.0.1
```

### 5. Run migrations
```bash
python manage.py makemigrations clients leads projects staff dashboard
python manage.py migrate
```

### 6. Load seed data
```bash
python manage.py shell < seed.py
```

### 7. Start the server
```bash
python manage.py runserver
```

API runs at: `http://localhost:8000/api/`

---

## API Reference

### Authentication
```
POST /api/auth/login/          # { username, password } → { access, refresh }
POST /api/auth/refresh/        # { refresh } → { access }
```
Use `Authorization: Bearer <token>` header on all authenticated requests.

### Clients
```
GET    /api/clients/           # List all clients
POST   /api/clients/           # Create client
GET    /api/clients/{id}/      # Get client detail
PUT    /api/clients/{id}/      # Update client
DELETE /api/clients/{id}/      # Delete client
GET    /api/clients/{id}/projects/  # Client's projects
```

### Leads
```
GET    /api/leads/             # List leads (auth required)
POST   /api/leads/             # Submit new lead (public — website form)
POST   /api/leads/{id}/convert/  # Convert lead to client
```

### Projects
```
GET    /api/projects/          # List projects
POST   /api/projects/          # Create project
GET    /api/projects/{id}/     # Project detail
PATCH  /api/projects/{id}/     # Update project (status, progress)
POST   /api/projects/{id}/toggle_risk/  # Toggle risk flag
GET    /api/projects/{id}/export/       # Export project as JSON
GET    /api/projects/{id}/milestones/   # List milestones
POST   /api/projects/{id}/milestones/  # Add milestone
```

### Staff
```
GET    /api/staff/             # List staff
POST   /api/staff/             # Create staff member (creates Django user)
GET    /api/staff/{id}/workload/  # Staff member workload
```

### Dashboard
```
GET    /api/dashboard/overview/  # Summary metrics
```

---

## Role-Based Access Control

| Role            | Access Level                        |
|-----------------|-------------------------------------|
| Admin           | Full access to all endpoints        |
| Project Manager | Manage projects, clients, leads     |
| Engineer        | View only assigned projects         |

---

## Frontend Setup (Next.js)

```bash
cd client
npx create-next-app@latest . --typescript --tailwind --app
npm install axios react-query recharts
npm run dev
```

Frontend runs at: `http://localhost:3000`

### Key Pages to Build
| Page | Route | Auth |
|------|-------|------|
| Home | `/` | Public |
| Services | `/services` | Public |
| Contact | `/contact` | Public |
| Admin Login | `/admin/login` | Public |
| Dashboard | `/admin` | Admin/PM |
| Clients | `/admin/clients` | Admin/PM |
| Projects | `/admin/projects` | Admin/PM/Engineer |
| Staff | `/admin/staff` | Admin |
| SPOF Checker | `/admin/spof` | Admin/PM |

---

## Lead Scoring Logic

Leads are auto-scored (0–100) on creation:

| Factor | Points |
|--------|--------|
| High-value service (M&E, Data Center, Commissioning) | +30 |
| Standard service | +15 |
| Detailed project brief (>100 chars) | +20 |
| Status = Qualified | +30 |
| Status = Contacted | +10 |
| Company name provided | +20 |

Score labels: Hot (≥80), Warm (≥60), Cold (<60)

---

## SPOF Checklist (Data Center Projects)

Available at `GET /api/projects/{id}/` — attach a `spof_checklist` JSON field
or use the interactive dashboard SPOF checker UI for manual validation.

---

## Production Checklist

- [ ] Change `SECRET_KEY` to a strong random value
- [ ] Set `DEBUG=False`
- [ ] Configure MySQL with strong credentials
- [ ] Set up HTTPS (Nginx + Let's Encrypt)
- [ ] Configure `ALLOWED_HOSTS` with your domain
- [ ] Set up static file serving (`collectstatic`)
- [ ] Configure proper CORS origins
- [ ] Set up proper email backend (replace console logger)
- [ ] Add `gunicorn` for production WSGI serving
