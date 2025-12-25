# Module 1: The Robotic Nervous System (ROS 2) - API Contracts

## Overview
This document defines the API contracts and interface specifications for Module 1: The Robotic Nervous System (ROS 2). These contracts ensure consistent communication patterns and interface definitions throughout the module.

## 1. Core ROS 2 Communication Contracts

### 1.1 Topic Contracts

#### /robot_state/joint_states
- **Type**: sensor_msgs/JointState
- **Purpose**: Publishes current joint positions, velocities, and efforts
- **Frequency**: 50 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - name: Array<string> (joint names)
  - position: Array<float64> (joint positions in radians)
  - velocity: Array<float64> (joint velocities in rad/s)
  - effort: Array<float64> (joint efforts in Nm)

#### /robot_state/odom
- **Type**: nav_msgs/Odometry
- **Purpose**: Publishes robot odometry data
- **Frequency**: 50 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - child_frame_id: string
  - pose: geometry_msgs/PoseWithCovariance
  - twist: geometry_msgs/TwistWithCovariance

#### /sensor_data/imu
- **Type**: sensor_msgs/Imu
- **Purpose**: Publishes IMU sensor data
- **Frequency**: 100 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - orientation: geometry_msgs/Quaternion
  - angular_velocity: geometry_msgs/Vector3
  - linear_acceleration: geometry_msgs/Vector3

### 1.2 Service Contracts

#### /robot_control/set_joint_positions
- **Type**: Custom service (SetJointPositions)
- **Purpose**: Sets target joint positions for the robot
- **Timeout**: 5 seconds
- **Request Fields**:
  - joint_names: Array<string> (names of joints to control)
  - positions: Array<float64> (target positions in radians)
  - duration: Duration (time to reach target)
- **Response Fields**:
  - success: bool (whether command was accepted)
  - message: string (status message)
  - error_code: int32 (error code if failed)

#### /robot_control/get_robot_state
- **Type**: Custom service (GetRobotState)
- **Purpose**: Retrieves current robot state
- **Timeout**: 2 seconds
- **Request Fields**: None
- **Response Fields**:
  - joint_states: sensor_msgs/JointState
  - cartesian_pose: geometry_msgs/Pose
  - operational_mode: string (current operational mode)
  - error_status: string (current error status)

### 1.3 Action Contracts

#### /robot_control/move_to_pose
- **Type**: Custom action (MoveToPose)
- **Purpose**: Moves robot to specified pose with trajectory planning
- **Timeout**: 30 seconds default
- **Goal Fields**:
  - target_pose: geometry_msgs/PoseStamped (target pose with frame)
  - velocity_scaling: float64 (velocity scaling factor 0.0-1.0)
  - planning_options: MoveToPoseOptions (planning parameters)
- **Feedback Fields**:
  - current_pose: geometry_msgs/PoseStamped
  - distance_to_goal: float64
  - trajectory_progress: float64 (0.0-1.0)
- **Result Fields**:
  - success: bool
  - final_pose: geometry_msgs/PoseStamped
  - execution_time: Duration
  - error_code: int32

#### /robot_control/execute_trajectory
- **Type**: Custom action (ExecuteTrajectory)
- **Purpose**: Executes a predefined trajectory
- **Timeout**: 60 seconds default
- **Goal Fields**:
  - trajectory: trajectory_msgs/JointTrajectory
  - execution_mode: string (normal, fast, precise)
- **Feedback Fields**:
  - current_point_index: int32
  - time_from_start: Duration
  - trajectory_progress: float64 (0.0-1.0)
- **Result Fields**:
  - success: bool
  - points_executed: int32
  - execution_time: Duration
  - error_code: int32

## 2. Message Definitions

### 2.1 Custom Service Messages

#### SetJointPositions.srv
```
string[] joint_names
float64[] positions
duration duration
---
bool success
string message
int32 error_code
```

#### GetRobotState.srv
```
---
sensor_msgs/JointState joint_states
geometry_msgs/Pose cartesian_pose
string operational_mode
string error_status
```

### 2.2 Custom Action Messages

#### MoveToPose.action
```
# Goal
geometry_msgs/PoseStamped target_pose
float64 velocity_scaling
MoveToPoseOptions planning_options

# Feedback
geometry_msgs/PoseStamped current_pose
float64 distance_to_goal
float64 trajectory_progress

# Result
bool success
geometry_msgs/PoseStamped final_pose
duration execution_time
int32 error_code
```

#### ExecuteTrajectory.action
```
# Goal
trajectory_msgs/JointTrajectory trajectory
string execution_mode

# Feedback
int32 current_point_index
duration time_from_start
float64 trajectory_progress

# Result
bool success
int32 points_executed
duration execution_time
int32 error_code
```

## 3. Quality of Service (QoS) Contracts

### 3.1 Topic QoS Profiles

#### Joint States Topic
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 100ms
- **Liveliness**: Automatic

#### Odometry Topic
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last (depth: 10)
- **Deadline**: 20ms
- **Liveliness**: Automatic

#### Sensor Data Topics
- **Reliability**: Best Effort
- **Durability**: Volatile
- **History**: Keep All
- **Deadline**: 50ms
- **Liveliness**: Automatic

### 3.2 Service QoS Profiles

#### Control Services
- **Reliability**: Reliable
- **Durability**: Transient Local
- **History**: Keep Last (depth: 1)
- **Deadline**: 5s
- **Liveliness**: Automatic

## 4. Interface Compatibility Contracts

### 4.1 Version Compatibility
- All interfaces must maintain backward compatibility within ROS 2 Humble
- Breaking changes require major version increment
- Deprecation warnings must be provided 6 months before removal

### 4.2 Performance Contracts
- Topic publishing frequency must be maintained within ±5% tolerance
- Service calls must respond within specified timeout
- Action goals must provide feedback at minimum 10Hz rate

### 4.3 Error Handling Contracts
- All services must return appropriate error codes
- Actions must handle cancellation requests
- Topics must handle connection/disconnection gracefully

## 5. Security Contracts

### 5.1 Authentication
- Control services require authentication for safety-critical operations
- Network communication uses ROS 2 security framework
- Access control based on user roles and permissions

### 5.2 Data Validation
- All incoming data must be validated before processing
- Bounds checking for all numerical values
- Format validation for string parameters

## 6. Testing Contracts

### 6.1 Interface Testing
- All topics must have publishers and subscribers verified
- Service interfaces must be tested with valid and invalid inputs
- Action interfaces must be tested with normal and error conditions

### 6.2 Performance Testing
- Latency measurements for all communication paths
- Throughput testing for high-frequency topics
- Stress testing under maximum expected load

This contract ensures that all ROS 2 communication patterns in Module 1 follow consistent, well-defined interfaces that can be reliably implemented and tested.