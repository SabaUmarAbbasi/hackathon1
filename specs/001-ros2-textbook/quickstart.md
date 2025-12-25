# Quickstart Guide: ROS 2 Textbook Module Development

## Prerequisites

- Node.js (version 18.0 or higher)
- npm or yarn package manager
- Git for version control
- Basic knowledge of Markdown and JavaScript

## Setup Docusaurus Project

1. **Install Docusaurus globally**:
   ```bash
   npm install -g @docusaurus/init
   ```

2. **Create new Docusaurus project** (if not already existing):
   ```bash
   npx @docusaurus/init@latest init textbook classic
   cd textbook
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

## Project Structure

The textbook follows this directory structure:

```
textbook/
├── docs/
│   ├── module1/
│   │   ├── intro-to-ros2.md
│   │   ├── ros2-communication.md
│   │   └── humanoid-urdf.md
│   └── intro.md
├── src/
│   ├── components/
│   └── css/
├── static/
│   └── img/
├── docusaurus.config.js
├── sidebars.js
└── package.json
```

## Create Module 1 Content

1. **Create module directory**:
   ```bash
   mkdir docs/module1
   ```

2. **Create Chapter 1 - Introduction to ROS 2**:
   ```bash
   touch docs/module1/intro-to-ros2.md
   ```

3. **Create Chapter 2 - ROS 2 Communication**:
   ```bash
   touch docs/module1/ros2-communication.md
   ```

4. **Create Chapter 3 - Humanoid URDF**:
   ```bash
   touch docs/module1/humanoid-urdf.md
   ```

## Configure Navigation

1. **Update sidebars.js** to include Module 1:
   ```javascript
   module.exports = {
     tutorial: [
       'intro',
       {
         type: 'category',
         label: 'Module 1: The Robotic Nervous System (ROS 2)',
         items: [
           'module1/intro-to-ros2',
           'module1/ros2-communication',
           'module1/humanoid-urdf',
         ],
       },
     ],
   };
   ```

2. **Update docusaurus.config.js** to ensure proper site configuration:
   ```javascript
   // In your docusaurus.config.js
   module.exports = {
     title: 'AI-Native Textbook: Physical AI & Humanoid Robotics',
     tagline: 'A unified, AI-authored technical textbook',
     // ... other config
   };
   ```

## Running the Development Server

1. **Start development server**:
   ```bash
   npm start
   ```

2. **Open your browser** to `http://localhost:3000` to view the textbook

## Content Guidelines

- All content must be in Docusaurus-compatible Markdown
- Include runnable Python code examples using rclpy
- Follow beginner-friendly writing style
- Ensure technical accuracy with official ROS 2 documentation
- Add diagrams and explanations as needed
- Do not include Gazebo, Isaac, or VLA content (reserved for later modules)

## Deployment

To build the static site for deployment:

```bash
npm run build
```

The output will be in the `build/` directory, ready for deployment to GitHub Pages.