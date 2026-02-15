# Task Manager - Frontend

Modern, responsive task management application built with React, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Drag & Drop**: React DnD
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **UI**: Custom components with modern design system

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Backend API running (see backend README)

## 🛠️ Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API endpoint** (if needed)
   
   The app proxies API requests to `http://localhost:5001` by default.
   
   To change this, update `frontend/vite.config.ts`:
   ```typescript
   server: {
     proxy: {
       '/api': 'http://localhost:YOUR_PORT'
     }
   }
   ```

## 🏃 Running the Application

### Development Mode
```bash
npm run dev
```
Runs at `http://localhost:5173` (or next available port)

### Production Build
```bash
npm run build
```
Builds optimized production bundle to `dist/` directory

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── client.ts          # Axios API client
│   ├── components/
│   │   ├── CardItem.tsx       # Card component
│   │   ├── CardModal.tsx      # Card detail modal
│   │   ├── FileDropZone.tsx   # File upload component
│   │   ├── Header.tsx         # App header
│   │   ├── Layout.tsx         # Main layout wrapper
│   │   ├── ListColumn.tsx     # List (column) component
│   │   ├── MembersModal.tsx   # Board members modal
│   │   └── SearchBar.tsx      # Search component
│   ├── constants/
│   │   └── colors.ts          # Color system constants
│   ├── pages/
│   │   ├── BoardView.tsx      # Board detail page
│   │   ├── Dashboard.tsx      # Boards dashboard
│   │   ├── Login.tsx          # Login page
│   │   └── Register.tsx       # Registration page
│   ├── store/
│   │   ├── slices/
│   │   │   ├── authSlice.ts   # Authentication state
│   │   │   ├── boardSlice.ts  # Single board state
│   │   │   ├── boardsSlice.ts # Boards list state
│   │   │   └── uiSlice.ts     # UI state
│   │   ├── hooks.ts           # Typed Redux hooks
│   │   └── index.ts           # Store configuration
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── App.tsx                # Main app component
│   ├── main.tsx               # App entry point
│   └── index.css              # Global styles
├── public/                    # Static assets
├── dist/                      # Production build output
├── COLOR_SYSTEM.md            # Color palette documentation
├── COLOR_PREVIEW.md           # Visual color reference
├── IMPLEMENTATION_SUMMARY.md  # Implementation notes
├── index.html
├── package.json
├── tailwind.config.js         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
└── README.md
```

## 🎨 Color System

The app uses a modern, semantic color system:

- **Primary (Indigo)**: `#6366f1` - Main actions, headers
- **Secondary (Purple)**: `#8b5cf6` - Links, accents
- **Success (Emerald)**: `#10b981` - Success states
- **Danger (Rose)**: `#f43f5e` - Errors, delete actions
- **Warning (Amber)**: `#f59e0b` - Warnings, alerts
- **Neutral (Gray)**: `#6b7280` - General UI elements

See [COLOR_SYSTEM.md](./COLOR_SYSTEM.md) for detailed documentation.

## 🎯 Features

### Authentication
- User registration and login
- JWT token management
- Protected routes
- Persistent sessions

### Dashboard
- View all boards
- Create new boards
- Rename boards
- Delete boards
- Role-based board access

### Board View
- Kanban-style board layout
- Create, rename, delete lists
- Drag & drop list reordering
- Real-time board updates
- Member avatars display
- Search functionality

### Cards (Tasks)
- Create cards with title, description, due date, labels
- Drag & drop between lists
- Card detail modal with:
  - Edit description
  - Add/view comments
  - Upload attachments
  - View activity log
  - Due date tracking (with overdue indicators)
  - Labels/tags
- Delete cards

### Collaboration
- Invite members by email
- Role-based permissions (Admin, Editor, Viewer)
- Update member roles
- Remove members
- View member list

### Search
- Search cards by title/description
- Filter by board
- Quick card access from search results

## 🔐 Authentication Flow

1. User registers or logs in
2. JWT token stored in localStorage
3. Token included in all API requests
4. Protected routes redirect to login if not authenticated
5. Token validated on app load

## 📱 Responsive Design

The app is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎨 Styling

### Tailwind CSS
Custom configuration with:
- Extended color palette
- Custom font family (DM Sans)
- Responsive breakpoints
- Utility classes

### Component Patterns
```tsx
// Primary button
<button className="bg-primary hover:bg-primary-light text-white">
  Save
</button>

// Danger button
<button className="bg-danger hover:bg-danger-dark text-white">
  Delete
</button>

// Input with focus
<input className="border border-slate-300 focus:border-primary focus:ring-1 focus:ring-primary" />
```

## 🔄 State Management

### Redux Toolkit Slices

**authSlice**
- User authentication state
- Login/register/logout actions
- Token management

**boardsSlice**
- List of all boards
- Create/update/delete boards

**boardSlice**
- Single board details
- Lists and cards
- Members
- Card detail modal state

**uiSlice**
- UI state (modals, loading, etc.)

### Usage
```tsx
import { useAppDispatch, useAppSelector } from '../store/hooks';

const user = useAppSelector((state) => state.auth.user);
const dispatch = useAppDispatch();
```

## 🚀 API Integration

### API Client (`src/api/client.ts`)
```typescript
import { api } from '../api/client';

// GET request
const { data, error } = await api.get('/boards');

// POST request
const { data, error } = await api.post('/boards', { name: 'New Board' });
```

### Automatic Features
- JWT token injection
- Error handling
- Response parsing
- Type safety

## 🧩 Key Components

### CardItem
Displays individual card with:
- Title
- Task ID
- Due date (with overdue indicator)
- Labels
- Creator avatar
- Drag & drop support

### ListColumn
Kanban column with:
- List title
- Card list
- Add card form
- Drag & drop for cards
- List reordering
- Delete list

### CardModal
Full card details with:
- Edit description
- Comments section
- Attachments
- Activity log
- Delete card

### MembersModal
Board collaboration with:
- Member list
- Invite by email
- Role management
- Remove members

## 🎭 Drag & Drop

Uses React DnD for:
- Moving cards between lists
- Reordering lists
- Smooth animations
- Touch support

## 🐛 Common Issues

### Port Already in Use
```bash
# Vite will automatically use next available port
# Or specify port in vite.config.ts
```

### API Connection Error
- Ensure backend is running on port 5001
- Check proxy configuration in `vite.config.ts`
- Verify CORS settings in backend

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📦 Dependencies

### Production
- `react` & `react-dom` - UI library
- `@reduxjs/toolkit` - State management
- `react-redux` - Redux bindings
- `react-router-dom` - Routing
- `react-dnd` - Drag and drop
- `react-dnd-html5-backend` - DnD backend
- `axios` - HTTP client

### Development
- `vite` - Build tool
- `typescript` - Type safety
- `tailwindcss` - Utility-first CSS
- `@vitejs/plugin-react` - React plugin for Vite
- `autoprefixer` & `postcss` - CSS processing

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Environment Variables
Set `VITE_API_URL` if backend is on different domain:
```env
VITE_API_URL=https://your-api-domain.com
```

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#your-color',
    light: '#lighter-shade',
    dark: '#darker-shade',
  }
}
```

### Change Font
Edit `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Your Font', 'system-ui', 'sans-serif'],
}
```

## 📄 License

MIT

## 👨‍💻 Author

Task Manager Frontend Application
