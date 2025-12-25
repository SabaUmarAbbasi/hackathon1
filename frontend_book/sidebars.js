// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Home',
      items: [
        'intro',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 1: The Robotic Nervous System (ROS 2)',
      items: [
        'module-1-ros2-nervous-system/intro-to-ros2',
        {
          type: 'category',
          label: 'Chapter 1: Introduction to ROS 2',
          items: [
            'module-1-ros2-nervous-system/intro-to-ros2',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: ROS 2 Communication Patterns',
          items: [
            'module-1-ros2-nervous-system/ros2-communication',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Humanoid Robot URDF Models',
          items: [
            'module-1-ros2-nervous-system/humanoid-urdf',
          ],
        },
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 2: The Digital Twin (Gazebo & Unity)',
      items: [
        'module-2-digital-twin-simulation/digital-twins-intro',
        {
          type: 'category',
          label: 'Chapter 1: Introduction to Digital Twins',
          items: [
            'module-2-digital-twin-simulation/digital-twins-intro',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: Physics Simulation with Gazebo',
          items: [
            'module-2-digital-twin-simulation/physics-simulation-gazebo',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Visualization with Unity',
          items: [
            'module-2-digital-twin-simulation/visualization-unity',
          ],
        },
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 3: The AI-Robot Brain (NVIDIA Isaac™)',
      items: [
        'module-3-ai-robot-brain/index',
        {
          type: 'category',
          label: 'Chapter 1: NVIDIA Isaac Platform Overview',
          items: [
            'module-3-ai-robot-brain/chapter-1-nvidia-isaac-platform-overview',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: Perception & Navigation with Isaac ROS',
          items: [
            'module-3-ai-robot-brain/chapter-2-perception-navigation-isaac-ros',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Humanoid Navigation with Nav2',
          items: [
            'module-3-ai-robot-brain/chapter-3-humanoid-navigation-nav2',
          ],
        },
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Module 4: Vision-Language-Action (VLA)',
      items: [
        'module-4-vla-physical-ai/index',
        {
          type: 'category',
          label: 'Chapter 1: Vision-Language-Action for Physical AI',
          items: [
            'module-4-vla-physical-ai/chapter-1-vision-language-action-physical-ai',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 2: Voice-to-Action with LLMs',
          items: [
            'module-4-vla-physical-ai/chapter-2-voice-to-action-llms',
          ],
        },
        {
          type: 'category',
          label: 'Chapter 3: Cognitive Planning - Capstone Humanoid',
          items: [
            'module-4-vla-physical-ai/chapter-3-cognitive-planning-capstone-humanoid',
          ],
        },
      ],
      collapsed: false,
    },
  ],
};

module.exports = sidebars;