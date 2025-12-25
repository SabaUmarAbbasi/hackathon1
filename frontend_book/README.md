# AI-Native Textbook: Physical AI & Humanoid Robotics

This is a Docusaurus-based documentation site for the AI-Native Textbook on Physical AI & Humanoid Robotics.

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

## Installation

```bash
npm install
```

## Local Development

```bash
npm start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Deployment

The site is configured for GitHub Pages deployment. The `baseUrl` is set to `/hackathon1/` to match the repository name.

## Project Structure

- `docs/` - Contains all documentation markdown files
  - `module1/` - Module 1: The Robotic Nervous System (ROS 2)
    - `intro-to-ros2.md` - Chapter 1: Introduction to ROS 2
    - `ros2-communication.md` - Chapter 2: Core ROS 2 Communication Primitives
    - `humanoid-urdf.md` - Chapter 3: Humanoid Structure with URDF
- `src/` - Custom React components and pages
  - `pages/index.js` - Home page redirect to documentation
  - `css/custom.css` - Custom styling
- `static/` - Static assets (images, icons)
- `docusaurus.config.js` - Site configuration
- `sidebars.js` - Navigation sidebar configuration

## Features

- Responsive design for all devices
- Dark/light mode support
- Search functionality
- Code syntax highlighting
- Modular content organization