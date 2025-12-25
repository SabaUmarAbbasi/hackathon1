---
sidebar_position: 4
---

# Humanoid Structure with URDF

## Introduction to URDF for Humanoid Robots

URDF (Unified Robot Description Format) is an XML-based format used to describe robot models in ROS. For humanoid robots, URDF provides a standardized way to define the physical structure, including links, joints, sensors, and other components. Understanding URDF is crucial for creating, simulating, and controlling humanoid robots.

## The Purpose of URDF in Humanoid Robotics

URDF serves several critical functions in humanoid robotics:

- **Physical Description**: Defines the robot's physical structure, including dimensions, mass, and inertial properties
- **Kinematic Chain**: Specifies how different parts of the robot are connected and how they move relative to each other
- **Visual and Collision Models**: Provides representations for simulation and visualization
- **Integration with ROS Tools**: Works seamlessly with ROS tools like RViz, Gazebo, MoveIt, and others

## Links: The Building Blocks of Robot Structure

**Links** represent rigid bodies in the robot. Each link has physical properties like mass, inertia, and visual/collision geometry. For a humanoid robot, links might represent:

- Head
- Torso
- Upper arms, lower arms, hands
- Pelvis
- Upper legs, lower legs, feet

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

## Modeling Humanoid Arms, Legs, and Torso

### Humanoid Arm Structure:
A typical humanoid arm might include these links and joints:
- Links: shoulder, upper_arm, lower_arm, hand
- Joints: shoulder_pan (revolute), shoulder_lift (revolute), elbow_flex (revolute), wrist joints

### Humanoid Leg Structure:
A typical humanoid leg might include:
- Links: hip, upper_leg, lower_leg, foot
- Joints: hip joints (multiple), knee_flex (revolute), ankle joints (multiple)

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

## Example: Simple Humanoid URDF

Here's a basic example of a humanoid robot URDF:

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Base link -->
  <link name="base_link">
    <inertial>
      <mass value="10.0" />
      <origin xyz="0 0 0.5" />
      <inertia ixx="1.0" ixy="0.0" ixz="0.0" iyy="1.0" iyz="0.0" izz="1.0" />
    </inertial>
    <visual>
      <origin xyz="0 0 0.5" />
      <geometry>
        <box size="0.2 0.2 1.0" />
      </geometry>
    </visual>
    <collision>
      <origin xyz="0 0 0.5" />
      <geometry>
        <box size="0.2 0.2 1.0" />
      </geometry>
    </collision>
  </link>

  <!-- Head -->
  <link name="head">
    <inertial>
      <mass value="2.0" />
      <origin xyz="0 0 0" />
      <inertia ixx="0.1" ixy="0.0" ixz="0.0" iyy="0.1" iyz="0.0" izz="0.1" />
    </inertial>
    <visual>
      <origin xyz="0 0 0" />
      <geometry>
        <sphere radius="0.1" />
      </geometry>
    </visual>
  </link>

  <joint name="neck_joint" type="revolute">
    <parent link="base_link" />
    <child link="head" />
    <origin xyz="0 0 1.0" />
    <axis xyz="0 1 0" />
    <limit lower="-0.5" upper="0.5" effort="10" velocity="1" />
  </joint>

  <!-- Left arm -->
  <link name="left_upper_arm">
    <inertial>
      <mass value="1.0" />
      <origin xyz="0 0 -0.15" />
      <inertia ixx="0.01" ixy="0.0" ixz="0.0" iyy="0.01" iyz="0.0" izz="0.01" />
    </inertial>
    <visual>
      <origin xyz="0 0 -0.15" />
      <geometry>
        <cylinder length="0.3" radius="0.05" />
      </geometry>
    </visual>
  </link>

  <joint name="left_shoulder_joint" type="revolute">
    <parent link="base_link" />
    <child link="left_upper_arm" />
    <origin xyz="0 0.15 0.5" />
    <axis xyz="0 1 0" />
    <limit lower="-1.57" upper="1.57" effort="10" velocity="1" />
  </joint>
</robot>
```

## Best Practices for Humanoid URDF

1. **Start Simple**: Begin with a basic skeleton and add complexity gradually
2. **Accurate Dimensions**: Use real measurements when possible
3. **Proper Inertial Properties**: Ensure realistic mass and inertia values for simulation
4. **Consistent Naming**: Use clear, consistent naming conventions
5. **Validation**: Test URDF files with tools like `check_urdf`
6. **Documentation**: Comment complex URDF files to explain the structure

## Connecting URDF to ROS 2 Communication

Once your URDF is defined, it integrates with ROS 2 communication through:

- **Joint State Messages**: URDF defines the joint names that appear in sensor_msgs/JointState messages
- **TF Trees**: URDF defines the transform relationships published by robot_state_publisher
- **Controller Interfaces**: URDF joint names match controller command topics
- **Planning Interfaces**: MoveIt uses URDF for collision checking and kinematic planning

## Summary

In this chapter, we've explored the Unified Robot Description Format (URDF) and its critical role in humanoid robotics. We've covered the fundamental components: links, joints, transmissions, and sensors, and how they work together to define a robot's physical structure. We've also seen practical examples of how to model humanoid components and connect them to ROS 2 controllers and simulators.

## Previous Chapters

To review earlier concepts:

- [Chapter 1: Introduction to ROS 2](../module1/intro-to-ros2) - Fundamentals and ROS 2 architecture
- [Chapter 2: Core ROS 2 Communication Primitives](../module1/ros2-communication) - Communication patterns and examples

In the next modules, we'll explore how to use this URDF model with simulation environments and control systems to bring your humanoid robot to life.