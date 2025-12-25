# Module 2: The Digital Twin (Gazebo & Unity) - Quick Start Guide

## Overview
This quick start guide provides a fast introduction to setting up and working with digital twin environments using Gazebo for physics simulation and Unity for visualization in humanoid robotics.

## Prerequisites
Before starting with Module 2, ensure you have:
- Completed Module 1 (ROS 2 fundamentals)
- ROS 2 (Humble Hawksbill or later) installed and configured
- Gazebo Garden or Fortress installed
- Unity Hub with Unity 2022.3 LTS installed
- Basic familiarity with terminal/command line operations

## Setting Up the Environment

### 1. Install Gazebo
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install ros-humble-gazebo-*

# Verify installation
gz --version
```

### 2. Install Unity Robotics Tools
1. Install Unity Hub from unity.com
2. Install Unity 2022.3 LTS through Unity Hub
3. Install Unity Robotics Hub package via Package Manager
4. Install ROS# (ROS Sharp) from Unity Asset Store

### 3. Verify ROS-Gazebo Integration
```bash
# Source ROS 2 environment
source /opt/ros/humble/setup.bash

# Launch Gazebo with ROS 2 bridge
gz sim

# Verify ROS 2 communication
ros2 topic list
```

## Quick Example: Basic Robot Simulation

### 1. Create a Simple World File
Create `simple_world.sdf`:
```xml
<?xml version="1.0" ?>
<sdf version="1.7">
  <world name="simple_world">
    <physics type="ode">
      <max_step_size>0.001</max_step_size>
      <real_time_factor>1</real_time_factor>
    </physics>

    <include>
      <uri>model://ground_plane</uri>
    </include>

    <include>
      <uri>model://sun</uri>
    </include>
  </world>
</sdf>
```

### 2. Launch the Simulation
```bash
# Launch Gazebo with your world
gz sim simple_world.sdf

# In another terminal, check available topics
ros2 topic list
```

## Basic Unity Integration

### 1. Set Up ROS Connection in Unity
Create a simple ROS connection script:

```csharp
using UnityEngine;
using RosMessageTypes.Std;
using RosMessageTypes.Geometry;
using RosConnection = RosSharp.RosBridgeClient.RosConnection;

public class RobotController : MonoBehaviour
{
    private RosConnection ros;

    void Start()
    {
        ros = GetComponent<RosConnection>();
        ros.Subscribe<OdometryMessage>("/robot/odom", ReceiveOdometry);
    }

    void ReceiveOdometry(OdometryMessage msg)
    {
        // Convert ROS coordinates to Unity coordinates
        Vector3 position = new Vector3(
            (float)msg.pose.pose.position.x,
            (float)msg.pose.pose.position.z,  // ROS Z -> Unity Y
            (float)msg.pose.pose.position.y   // ROS Y -> Unity Z
        );

        transform.position = position;
    }
}
```

### 2. Configure ROS Settings in Unity
1. Add RosConnector prefab to your scene
2. Set ROS bridge server IP and port (typically 127.0.0.1:9090)
3. Connect to ROS bridge
4. Test communication with simple messages

## Common Digital Twin Patterns

### 1. Sensor Simulation Pattern
```bash
# Launch robot with simulated sensors
ros2 launch my_robot_gazebo robot_with_sensors.launch.py

# Subscribe to sensor data in Unity
# LiDAR: /robot/laser_scan
# Camera: /robot/camera/image_raw
# IMU: /robot/imu/data
```

### 2. Control Loop Pattern
```
Unity UI → ROS Topics → Gazebo Simulation → Robot State → Unity Visualization
```

## Troubleshooting Quick Fixes

### Common Gazebo Issues
- **Gazebo won't start**: Check GPU drivers and run `nvidia-smi` if using NVIDIA
- **Physics instability**: Reduce time step in world file or increase iterations
- **ROS topics not appearing**: Ensure `gz_ros2_control` is properly configured

### Common Unity Issues
- **Connection refused**: Verify ROS bridge is running (`ros2 run rosbridge_server rosbridge_websocket`)
- **Coordinate mismatch**: Implement proper ROS-Unity coordinate transformation
- **Performance issues**: Reduce model complexity or use LOD system

## Next Steps

### Immediate Actions
1. Complete the hands-on exercises in Chapter 1
2. Practice creating custom world files in Gazebo
3. Experiment with basic Unity-ROS communication
4. Explore the example robot models provided

### Module Progression
1. Chapter 1: Digital Twins - Understand core concepts
2. Chapter 2: Gazebo Physics - Master simulation techniques
3. Chapter 3: Unity Visualization - Create compelling visualizations
4. Integration Project: Combine all components in a complete digital twin

## Essential Commands Reference

### Gazebo Commands
```bash
gz sim                    # Launch Gazebo GUI
gz sim -r                 # Launch with physics paused
gz sim -s plugin_name     # Load specific plugin
gz model -m robot_name -x 1 -y 2 -z 3  # Spawn model at position
```

### ROS Commands for Simulation
```bash
ros2 run rviz2 rviz2                            # Launch RViz for visualization
ros2 run rqt_graph rqt_graph                   # Visualize ROS graph
ros2 topic list                                # List available topics
ros2 service list                              # List available services
ros2 param list /node_name                     # List parameters for a node
```

### Unity ROS Communication
- Default ROS bridge port: 9090
- WebSocket connection: ws://localhost:9090
- Common topics: /tf, /joint_states, /cmd_vel

## Getting Help
- Check the detailed chapters for comprehensive explanations
- Refer to official documentation for Gazebo and Unity
- Use ROS Answers for specific ROS integration questions
- Join robotics simulation communities for best practices

This quick start provides the foundation to begin working with digital twins. The full chapters will provide detailed explanations and advanced techniques for creating sophisticated simulation environments.