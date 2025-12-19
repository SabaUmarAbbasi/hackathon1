// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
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
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'module2/digital-twins-intro',
        'module2/physics-simulation-gazebo',
        'module2/visualization-unity',
      ],
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'module-3-ai-robot-brain/index',
        'module-3-ai-robot-brain/chapter-1-nvidia-isaac-platform-overview',
        'module-3-ai-robot-brain/chapter-2-perception-navigation-isaac-ros',
        'module-3-ai-robot-brain/chapter-3-humanoid-navigation-nav2',
      ],
    },
  ],
};

module.exports = sidebars;