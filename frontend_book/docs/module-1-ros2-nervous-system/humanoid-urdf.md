---
sidebar_position: 4
---

import ChapterActions from '@site/src/components/ChapterActions/ChapterActions';

# Humanoid Structure with URDF

<ChapterActions />

## Introduction to URDF for Humanoid Robots

URDF (Unified Robot Description Format) is an XML-based format used to describe robot models in ROS. For humanoid robots, URDF provides a standardized way to define the physical structure, including links, joints, sensors, and other components. Understanding URDF is crucial for creating, simulating, and controlling humanoid robots.

### Visual Explanation: URDF as Robot Blueprint
Think of URDF as a digital blueprint that defines every aspect of your robot:
```
Physical Reality ←→ URDF Description ←→ Simulation Model ←→ Control System
     ↑                      ↑                    ↑              ↑
Real Robot         XML File (URDF)      Gazebo/RViz     ROS 2 Nodes
```

## The Purpose of URDF in Humanoid Robotics

URDF serves several critical functions in humanoid robotics:

- **Physical Description**: Defines the robot's physical structure, including dimensions, mass, and inertial properties
- **Kinematic Chain**: Specifies how different parts of the robot are connected and how they move relative to each other
- **Visual and Collision Models**: Provides representations for simulation and visualization
- **Integration with ROS Tools**: Works seamlessly with ROS tools like RViz, Gazebo, MoveIt, and others

### Real-World Example: ATLAS Robot URDF
The Boston Dynamics ATLAS humanoid robot uses a complex URDF file with over 28 degrees of freedom, including:
- 6 DOF per leg (hip, knee, ankle)
- 7 DOF per arm (shoulder, elbow, wrist)
- 2 DOF neck joint
- Torso and pelvis links

## Links: The Building Blocks of Robot Structure

**Links** represent rigid bodies in the robot. Each link has physical properties like mass, inertia, and visual/collision geometry. For a humanoid robot, links might represent:

- Head
- Torso
- Upper arms, lower arms, hands
- Pelvis
- Upper legs, lower legs, feet

### Link Structure Deep-Dive
Each link contains three main sections:
1. **Inertial**: Physical properties for dynamics simulation
2. **Visual**: How the link appears in visualization
3. **Collision**: How the link interacts in collision detection

Here's an example of a simple link definition:

```xml
<link name="base_link">
  <inertial>
    <mass value="1.0" />
    <origin xyz="0 0 0" />
    <inertia ixx="0.01" ixy="0.0" ixz="0.0" iyy="0.01" iyz="0.0" izz="0.01" />
  </inertial>
  <visual>
    <origin xyz="0 0 0" rpy="0 0 0" />
    <geometry>
      <box size="0.1 0.1 0.1" />
    </geometry>
  </visual>
  <collision>
    <origin xyz="0 0 0" rpy="0 0 0" />
    <geometry>
      <box size="0.1 0.1 0.1" />
    </geometry>
  </collision>
</link>
```

### Key Link Properties:
- **mass**: Physical mass of the link
- **inertia**: Inertial tensor describing how mass is distributed
- **visual**: How the link appears in visualization
- **collision**: How the link interacts in collision detection

### Visual Explanation: Link Components
```
Link: base_link
├── Inertial Properties (for physics simulation)
│   ├── Mass: 1.0 kg
│   ├── Center of Mass: (0, 0, 0)
│   └── Inertia Tensor: [ixx, ixy, ixz, iyy, iyz, izz]
├── Visual Model (for rendering)
│   ├── Geometry: Box (0.1x0.1x0.1 m)
│   └── Origin: Position & Orientation
└── Collision Model (for collision detection)
    ├── Geometry: Box (0.1x0.1x0.1 m)
    └── Origin: Position & Orientation
```

## Joints: Connecting the Robot Structure

**Joints** define the connections between links and specify how they can move relative to each other. For humanoid robots, different joint types are essential:

### Joint Types in Humanoid Robots:
- **Revolute**: Rotational joint with limited range (e.g., elbow, knee)
- **Continuous**: Rotational joint with unlimited range (e.g., shoulder)
- **Prismatic**: Linear sliding joint (rarely used in humanoids)
- **Fixed**: No movement (e.g., attaching sensors)

Example joint definition:

```xml
<joint name="shoulder_joint" type="revolute">
  <parent link="torso" />
  <child link="upper_arm" />
  <origin xyz="0.0 0.15 0.3" rpy="0 0 0" />
  <axis xyz="0 1 0" />
  <limit lower="-1.57" upper="1.57" effort="100" velocity="1" />
</joint>
```

### Key Joint Properties:
- **parent/child**: Links that the joint connects
- **origin**: Position and orientation of the joint
- **axis**: Axis of rotation or translation
- **limit**: Range of motion and physical constraints

### Joint Limitations Deep-Dive
Humanoid joints have specific limitations that reflect human anatomy:
- **Shoulder**: ~180° abduction, ~90° adduction
- **Elbow**: ~0° to ~150° flexion
- **Knee**: ~0° to ~135° flexion
- **Hip**: Multiple DOF for complex movement

## Transmissions: Connecting to Actuators

**Transmissions** define how joints connect to actuators (motors) and sensors. While not always necessary for basic URDF, they're important for simulation and control:

```xml
<transmission name="shoulder_trans">
  <type>transmission_interface/SimpleTransmission</type>
  <joint name="shoulder_joint">
    <hardwareInterface>hardware_interface/EffortJointInterface</hardwareInterface>
  </joint>
  <actuator name="shoulder_motor">
    <hardwareInterface>hardware_interface/EffortJointInterface</hardwareInterface>
    <mechanicalReduction>1</mechanicalReduction>
  </actuator>
</transmission>
```

### Transmission Types for Humanoid Robots:
- **EffortJointInterface**: Direct torque control (for precise force control)
- **PositionJointInterface**: Position control (for precise positioning)
- **VelocityJointInterface**: Velocity control (for smooth motion)

## Sensors: Perception Capabilities

URDF can also define sensor locations and properties, which is crucial for humanoid robots that rely on various sensors:

```xml
<gazebo reference="head_link">
  <sensor name="camera" type="camera">
    <pose>0.05 0 0 0 0 0</pose>
    <camera>
      <horizontal_fov>1.047</horizontal_fov>
      <image>
        <width>640</width>
        <height>480</height>
      </image>
    </camera>
  </sensor>
</gazebo>
```

### Common Sensors in Humanoid Robots:
- **Cameras**: Visual perception (stereo, RGB-D)
- **IMU**: Inertial measurement (orientation, acceleration)
- **Force/Torque**: Contact detection (in feet, hands)
- **LIDAR**: Environment mapping (rarely used in humanoids)

## Modeling Humanoid Arms, Legs, and Torso

### Humanoid Arm Structure:
A typical humanoid arm might include these links and joints:
- Links: shoulder, upper_arm, lower_arm, hand
- Joints: shoulder_pan (revolute), shoulder_lift (revolute), elbow_flex (revolute), wrist joints

**Visual Explanation: Humanoid Arm Kinematic Chain**
```
torso → shoulder_pan_joint → shoulder → shoulder_lift_joint → upper_arm →
elbow_flex_joint → lower_arm → wrist_joints → hand
```

### Humanoid Leg Structure:
A typical humanoid leg might include:
- Links: hip, upper_leg, lower_leg, foot
- Joints: hip joints (multiple), knee_flex (revolute), ankle joints (multiple)

**Visual Explanation: Humanoid Leg Kinematic Chain**
```
pelvis → hip_joints → hip → knee_flex_joint → lower_leg → ankle_joints → foot
```

### Torso Structure:
The torso typically connects the head, arms, and legs:
- Links: pelvis, torso, head
- Joints: neck joint, torso joints for flexibility

## How URDF Connects to ROS 2 Controllers and Simulators

### ROS 2 Integration:
1. **Robot State Publisher**: Publishes joint states and transforms for visualization
2. **Joint State Publisher**: Provides GUI controls for testing
3. **Controllers**: Interface with the physical or simulated robot

### Simulation Integration:
- **Gazebo/RViz**: Use URDF for visualization and physics simulation
- **MoveIt**: Uses URDF for motion planning and collision checking
- **Controllers**: Connect to joints defined in URDF

### Real-World Example: NAO Robot URDF Integration
The SoftBank Robotics NAO uses URDF to integrate with ROS 2:
- **25 DOF** modeled in URDF
- **Joint state publisher** for feedback
- **Controllers** for each joint type
- **Sensors** for IMU, cameras, and force/torque

## Example: Complete Humanoid URDF

Here's a more comprehensive example of a humanoid robot URDF:

```xml
<?xml version="1.0"?>
<robot name="advanced_humanoid">
  <!-- Pelvis (root link) -->
  <link name="base_link">
    <inertial>
      <mass value="5.0" />
      <origin xyz="0 0 0" />
      <inertia ixx="0.1" ixy="0.0" ixz="0.0" iyy="0.1" iyz="0.0" izz="0.1" />
    </inertial>
    <visual>
      <origin xyz="0 0 0" />
      <geometry>
        <box size="0.2 0.2 0.1" />
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0" />
      <geometry>
        <box size="0.2 0.2 0.1" />
      </geometry>
    </collision>
  </link>

  <!-- Torso -->
  <link name="torso">
    <inertial>
      <mass value="8.0" />
      <origin xyz="0 0 0.25" />
      <inertia ixx="0.5" ixy="0.0" ixz="0.0" iyy="0.5" iyz="0.0" izz="0.2" />
    </inertial>
    <visual>
      <origin xyz="0 0 0.25" />
      <geometry>
        <box size="0.3 0.2 0.5" />
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0.25" />
      <geometry>
        <box size="0.3 0.2 0.5" />
      </geometry>
    </collision>
  </link>

  <joint name="torso_joint" type="fixed">
    <parent link="base_link" />
    <child link="torso" />
    <origin xyz="0 0 0.05" />
  </joint>

  <!-- Head -->
  <link name="head">
    <inertial>
      <mass value="2.0" />
      <origin xyz="0 0 0.1" />
      <inertia ixx="0.05" ixy="0.0" ixz="0.0" iyy="0.05" iyz="0.0" izz="0.05" />
    </inertial>
    <visual>
      <origin xyz="0 0 0.1" />
      <geometry>
        <sphere radius="0.1" />
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0.1" />
      <geometry>
        <sphere radius="0.1" />
      </geometry>
    </collision>
  </link>

  <joint name="neck_joint" type="revolute">
    <parent link="torso" />
    <child link="head" />
    <origin xyz="0 0 0.5" />
    <axis xyz="0 1 0" />
    <limit lower="-0.5" upper="0.5" effort="5" velocity="1" />
  </joint>

  <!-- Left Arm -->
  <link name="left_shoulder">
    <inertial>
      <mass value="1.0" />
      <origin xyz="0 0 -0.05" />
      <inertia ixx="0.01" ixy="0.0" ixz="0.0" iyy="0.01" iyz="0.0" izz="0.005" />
    </inertial>
    <visual>
      <origin xyz="0 0 -0.05" />
      <geometry>
        <cylinder length="0.1" radius="0.05" />
      </geometry>
    </visual>
  </link>

  <joint name="left_shoulder_pan" type="revolute">
    <parent link="torso" />
    <child link="left_shoulder" />
    <origin xyz="0 0.15 0.3" />
    <axis xyz="0 1 0" />
    <limit lower="-1.57" upper="1.57" effort="10" velocity="2" />
  </joint>

  <link name="left_upper_arm">
    <inertial>
      <mass value="1.5" />
      <origin xyz="0 0 -0.15" />
      <inertia ixx="0.02" ixy="0.0" ixz="0.0" iyy="0.02" iyz="0.0" izz="0.005" />
    </inertial>
    <visual>
      <origin xyz="0 0 -0.15" />
      <geometry>
        <cylinder length="0.3" radius="0.05" />
      </geometry>
    </visual>
  </link>

  <joint name="left_shoulder_lift" type="revolute">
    <parent link="left_shoulder" />
    <child link="left_upper_arm" />
    <origin xyz="0 0 0" />
    <axis xyz="1 0 0" />
    <limit lower="-2.0" upper="1.0" effort="15" velocity="2" />
  </joint>
</robot>
```

## Best Practices for Humanoid URDF

### Best Practices:
1. **Start Simple**: Begin with a basic skeleton and add complexity gradually
2. **Accurate Dimensions**: Use real measurements when possible
3. **Proper Inertial Properties**: Ensure realistic mass and inertia values for simulation
4. **Consistent Naming**: Use clear, consistent naming conventions (e.g., left_arm_shoulder_joint)
5. **Validation**: Test URDF files with tools like `check_urdf`
6. **Documentation**: Comment complex URDF files to explain the structure
7. **Modular Design**: Use xacro for parameterized and reusable URDF components
8. **Realistic Constraints**: Set appropriate joint limits based on physical capabilities

### Common Pitfalls:
1. **Inconsistent Units**: Mixing meters, centimeters, or other units
2. **Invalid Inertial Tensors**: Non-positive definite or unrealistic values
3. **Floating Point Precision**: Using too many decimal places causing numerical issues
4. **Overly Complex Geometry**: Using detailed meshes that slow down simulation
5. **Missing Transmissions**: Forgetting to define transmission interfaces for control

## Connecting URDF to ROS 2 Communication

Once your URDF is defined, it integrates with ROS 2 communication through:

- **Joint State Messages**: URDF defines the joint names that appear in sensor_msgs/JointState messages
- **TF Trees**: URDF defines the transform relationships published by robot_state_publisher
- **Controller Interfaces**: URDF joint names match controller command topics
- **Planning Interfaces**: MoveIt uses URDF for collision checking and kinematic planning

### Visual Explanation: URDF to ROS 2 Flow
```
URDF File → Robot State Publisher → TF Transforms → RViz Visualization
    ↓            ↓                     ↓              ↓
Joint Names → Joint States → Transform Tree → Robot Model Display
```

## Learning Checkpoints

After reading this chapter, you should be able to:
- [ ] Define the basic components of a URDF file
- [ ] Create links with proper inertial, visual, and collision properties
- [ ] Define joints with appropriate types and constraints
- [ ] Model humanoid body parts (arms, legs, torso)
- [ ] Integrate URDF with ROS 2 simulation and control systems
- [ ] Apply best practices for humanoid robot modeling

## Real-World Applications

### Example: HRP-4 Humanoid Robot
The HRP-4 humanoid robot by AIST has:
- **32 DOF** modeled in URDF
- **Multiple sensors** including cameras, IMU, and force/torque sensors
- **Complex transmissions** for precise control of each joint
- **Detailed visual models** for realistic simulation

### Example: ROS-Industrial Humanoid Models
ROS-Industrial maintains URDF models for various humanoid robots, including:
- Standardized joint naming conventions
- Proper inertial properties for simulation
- Integration with MoveIt for motion planning
- Compatibility with Gazebo for physics simulation

## Summary

In this chapter, we've explored the Unified Robot Description Format (URDF) and its critical role in humanoid robotics. We've covered the fundamental components: links, joints, transmissions, and sensors, and how they work together to define a robot's physical structure. We've also seen practical examples of how to model humanoid components and connect them to ROS 2 controllers and simulators.

URDF serves as the bridge between the physical robot and its digital representation, enabling simulation, visualization, and control of complex humanoid systems.

## Previous Chapters

To review earlier concepts:

- [Chapter 1: Introduction to ROS 2](./intro-to-ros2) - Fundamentals and ROS 2 architecture
- [Chapter 2: Core ROS 2 Communication Primitives](./ros2-communication) - Communication patterns and examples

In the next modules, we'll explore how to use this URDF model with simulation environments and control systems to bring your humanoid robot to life.