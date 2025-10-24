# Advanced Task Management App

A modern, advanced task management application built with Next.js featuring an interactive 3D visualization widget. This project demonstrates advanced frontend development techniques including state management, dynamic theming, and Three.js integration.

## Features

- **Kanban Board Layout** - Visual task organization with drag-and-drop columns (To Do, In Progress, Done)
- **Dark/Light Mode** - Seamless theme switching with smooth transitions
- **Interactive 3D Widget** - Rotating cube that changes color based on task completion rate
  - Gray: No tasks completed
  - Red: Some progress (< 50%)
  - Orange: Half complete (≥ 50%)
  - Green: All tasks complete (100%)
- **Task Cards** with progress tracking, comments, attachments, and team member avatars
- **Collapsible Sidebar** - Project and task organization with expandable sections

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **3D Graphics**: React Three/Fiber
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd advanced-todo-tobams
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production
```bash
npm run build
npm start
```

## Project Structure
```
task-management-app/
├── app/
│   ├── page.tsx          # Main application component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles with Tailwind directives
├── public/               # Static assets
└── package.json          # Dependencies
```

## Key Components

### SmallProgressCube
A 3D widget built with Three.js that visualizes task completion in real-time. The cube rotates continuously and scales up on hover, providing immediate visual feedback on project progress.

### TaskCard
Displays individual task information including:
- Task title and project name
- Progress bar with color-coded completion status
- Metadata (comments, attachments, assignees)
- Due dates
- Progress cube (changes color depending on completion rate)

### Sidebar Navigation
Collapsible navigation with:
- Project organization (3 projects)
- Task filtering by status
- Quick access to team features

## Customization

### Adding New Tasks

Tasks are stored in the component state. To add new tasks, modify the initial state array in `app/page.tsx`:
```typescript
const [tasks, setTasks] = useState([
  {
    id: 12,
    title: 'Your task title',
    project: 'Project name',
    status: 'To do', // 'To do' | 'In progress' | 'Done'
    progress: 5, // 0-10
    date: '1 Jan 2023',
    comments: 0,
    attachments: 0,
    assignees: 1
  },
  // ... existing tasks
]);
```

### Customizing Colors

Edit the color schemes in `app/page.tsx`:

- Progress bar colors: `getProgressColor()` function
- 3D cube colors: `SmallProgressCube` component
- Theme colors: Tailwind classes throughout components

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure build settings
4. Click "Deploy"

### Environment Variables

No environment variables are required for this project as it uses client-side state management only.

## Performance Considerations

- Task cards use conditional rendering to optimize performance
- Tailwind CSS provides minimal CSS bundle size

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Requires WebGL support for 3D visualization

## License

This project is open source and available under the MIT License.

## Acknowledgments

- React Three/Fiber for 3D graphics capabilities
- Lucide for the icon set
- Vercel for Next.js framework

---

Built with Next.js and deployed on Vercel.
