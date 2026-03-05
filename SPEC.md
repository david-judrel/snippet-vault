# SnippetVault - Code Snippet Sharing Platform

## 1. Project Overview

**Project Name:** SnippetVault  
**Type:** Full-stackCore Functionality:** Web Application  
** A professional platform for sharing, discovering, and collaborating on code snippets with multilingual support  
**Target Users:** Developers, students, and tech enthusiasts

## 2. Tech Stack

### Backend
- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** express-validator

### Frontend
- **Framework:** React 18 with Vite
- **Styling:** CSS Modules + CSS Variables
- **State Management:** React Context API
- **i18n:** react-i18next
- **Code Editor:** Monaco Editor (VS Code editor)
- **HTTP Client:** Axios
- **Routing:** React Router DOM v6

## 3. UI/UX Specification

### Color Palette
- **Primary:** #6366f1 (Indigo)
- **Primary Dark:** #4f46e5
- **Secondary:** #10b981 (Emerald)
- **Background Dark:** #0f172a (Slate 900)
- **Background Card:** #1e293b (Slate 800)
- **Background Hover:** #334155 (Slate 700)
- **Text Primary:** #f8fafc (Slate 50)
- **Text Secondary:** #94a3b8 (Slate 400)
- **Border:** #334155 (Slate 700)
- **Error:** #ef4444 (Red)
- **Success:** #22c55e (Green)

### Typography
- **Font Family:** 'JetBrains Mono' for code, 'Outfit' for UI
- **Headings:** Outfit, weights 600-700
- **Body:** Outfit, weight 400
- **Code:** JetBrains Mono, weight 400

### Layout
- **Max Width:** 1400px
- **Sidebar:** 280px (collapsible on mobile)
- **Header:** 64px fixed
- **Border Radius:** 12px for cards, 8px for buttons, 6px for inputs

### Responsive Breakpoints
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

### Visual Effects
- **Card Shadows:** 0 4px 6px -1px rgba(0, 0, 0, 0.3)
- **Hover Transitions:** 200ms ease
- **Button Hover:** Scale 1.02 + brightness increase

## 4. Pages & Components

### Pages
1. **Home** - Featured snippets, trending, recent
2. **Explore** - Browse all snippets with filters
3. **Snippet Detail** - Full snippet view with comments
4. **Create/Edit Snippet** - Code editor with preview
5. **Profile** - User's snippets and stats
6. **Search Results** - Filtered search results

### Components
- **Navbar** - Logo, search, language switch, user menu
- **Sidebar** - Navigation, tags, trending
- **SnippetCard** - Preview card with code, stats, actions
- **CodeEditor** - Monaco editor with syntax highlighting
- **CommentSection** - Threaded comments
- **LikeButton** - Animated like with count
- **LanguageSwitcher** - Dropdown for EN/FR/ES/DE
- **SearchBar** - Instant search with suggestions
- **TagBadge** - Colored language/tag badges

## 5. Database Schema

### User
```
{
  username: String (unique, required),
  email: String (unique, required),
  password: String (hashed),
  avatar: String (URL),
  bio: String,
  createdAt: Date,
  snippetsCount: Number,
  likesReceived: Number
}
```

### Snippet
```
{
  title: String (required),
  description: String,
  code: String (required),
  language: String (required),
  tags: [String],
  author: ObjectId (ref: User),
  likes: [ObjectId (ref: User)],
  likesCount: Number,
  commentsCount: Number,
  isPublic: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Comment
```
{
  snippet: ObjectId (ref: Snippet),
  author: ObjectId (ref: User),
  content: String (required),
  createdAt: Date
}
```

## 6. API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login
- GET /api/auth/me

### Snippets
- GET /api/snippets (with pagination, filters)
- GET /api/snippets/:id
- POST /api/snippets
- PUT /api/snippets/:id
- DELETE /api/snippets/:id
- POST /api/snippets/:id/like
- GET /api/snippets/user/:username

### Comments
- GET /api/snippets/:id/comments
- POST /api/snippets/:id/comments
- DELETE /api/comments/:id

### Search
- GET /api/search?q=query&language=js&tags=react

## 7. i18n Languages
- English (en) - Default
- French (fr)
- Spanish (es)
- German (de)

## 8. Acceptance Criteria

- [ ] User can register and login
- [ ] User can create snippet with syntax highlighting
- [ ] User can like/unlike snippets
- [ ] User can comment on snippets
- [ ] Search works by title, language, tags
- [ ] Language can be switched instantly
- [ ] Responsive design works on all devices
- [ ] Professional dark theme UI
- [ ] Code editor supports 20+ languages
