# Jonathan Savastano - Portfolio

This is my portfolio website showcasing all of my game development and web development projects.

## Tech Stack

- **React** - Modern UI framework
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **CSS** - Custom properties drive the light and dark themes

## Features

- Issue-tracker layout with sidebar navigation, a project board, and list/detail views
- Site search (press `/` or `Ctrl+K`)
- Light and dark mode
- Fully responsive layout
- Interactive calculator component
- Digital clock
- Project showcases with videos and images
- Links to external projects (WPM counter, Weather app)

## Development

The React source code is in the `react-portfolio/` directory.

Projects are defined in `react-portfolio/src/data/projects.js`. Add an entry there and it
appears on the home board, in its project list, and in search.

To make changes:

```bash
cd react-portfolio
npm install
npm run dev  # Start development server
npm run build  # Build for production (outputs to parent directory)
```

After building, the static files will be in the root directory, ready for GitHub Pages deployment.

## Deployment

This site is deployed on GitHub Pages and serves static files from the root directory. 
