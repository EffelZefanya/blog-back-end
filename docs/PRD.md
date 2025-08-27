# PRD: Personal Blog Platform

## 1. Project Overview
**Goal:**  
Build a simple blog platform where users can create, read, update, and delete (CRUD) blog posts.  
Backend: **Express.js + Sequelize**, Frontend: **React + Tailwind CSS**.

**Primary Users:**  
- **Blog Owner:** Can create, edit, and delete posts.  
- **Visitors:** Can read posts.  

**Tech Stack:**  
- Backend: Node.js, Express.js, Sequelize, PostgreSQL (or MySQL)  
- Frontend: React.js, Tailwind CSS  
- Optional: JWT for authentication if needed  

---

## 2. Features & Requirements

### 2.1 Backend (Express.js + Sequelize)

#### 2.1.1 Models
- **Post**
  - `id` (UUID, primary key)
  - `title` (string, required)
  - `content` (text, required)
  - `author` (string, required)
  - `createdAt` (datetime)
  - `updatedAt` (datetime)

#### 2.1.2 API Endpoints
| Method | Endpoint    | Description           | Request Body                 | Response         |
|--------|------------|----------------------|------------------------------|----------------|
| GET    | /posts     | Get all posts         | -                            | Array of posts |
| GET    | /posts/:id | Get single post by ID | -                            | Post object    |
| POST   | /posts     | Create new post       | `{ title, content, author }` | Created post   |
| PUT    | /posts/:id | Update a post         | `{ title?, content?, author? }` | Updated post |
| DELETE | /posts/:id | Delete a post         | -                            | Success msg    |

#### 2.1.3 Validation & Error Handling
- Validate required fields (`title`, `content`, `author`)
- Proper HTTP status codes (200, 201, 400, 404, 500)
- Graceful error handling

---

### 2.2 Frontend (React + Tailwind CSS)

#### 2.2.1 Pages / Components
- **Home Page:** List all posts with title, author, created date
- **Post Detail Page:** Full content of a single post
- **Create / Edit Post Page:** Form for creating/updating posts
- **Navigation Component:** Header with links to Home and Create Post

#### 2.2.2 Functionality
- Fetch posts from backend (Axios / Fetch API)
- Form handling for creating/editing posts
- Loading and error states
- Responsive design with Tailwind CSS

---

### 2.3 Optional Features
- **Authentication:** JWT-based login for blog owner
- **Search:** Filter posts by title or content
- **Pagination:** Load posts in pages for scalability
- **Markdown Support:** Write posts using Markdown

---

## 3. UX/UI
- Clean, minimal, readable layout
- Tailwind for responsive, mobile-first design
- Post listing in card-style preview
- Easy navigation between posts

---

## 4. Milestones
1. **Backend Setup**
   - Initialize Express project
   - Configure Sequelize & DB connection
   - Create Post model and migration
   - Implement CRUD API endpoints
2. **Frontend Setup**
   - Initialize React project
   - Configure Tailwind CSS
   - Build basic pages & components
   - Integrate API with Axios
3. **Testing & Deployment**
   - Test CRUD operations
   - Responsive design check
   - Optional: Deploy backend on Heroku/Railway and frontend on Vercel

---

## 5. Success Metrics
- User can create, edit, and delete posts
- Posts correctly displayed on frontend
- Responsive design works on desktop & mobile
- API returns proper error messages on invalid requests
