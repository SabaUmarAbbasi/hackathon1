# Module 2: The Digital Twin (Gazebo & Unity) - API Contracts

## Overview
This document defines the API contracts and interface specifications for Module 2: The Digital Twin (Gazebo & Unity). These contracts ensure consistent communication patterns and interface definitions for simulation environments and digital twin integration.

## 1. Simulation Environment Contracts

### 1.1 Gazebo-Specific Topic Contracts

#### /gazebo/model_states
- **Type**: gazebo_msgs/ModelStates
- **Purpose**: Publishes states of all models in the simulation
- **Frequency**: 30 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - name: Array<string> (model names)
  - pose: Array<geometry_msgs/Pose> (model poses)
  - twist: Array<geometry_msgs/Twist> (model twists)

#### /gazebo/link_states
- **Type**: gazebo_msgs/LinkStates
- **Purpose**: Publishes states of all links in the simulation
- **Frequency**: 30 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - name: Array<string> (link names)
  - pose: Array<geometry_msgs/Pose> (link poses)
  - twist: Array<geometry_msgs/Twist> (link twists)

#### /gazebo/set_model_state
- **Type**: gazebo_msgs/SetModelState
- **Purpose**: Sets the state of a specific model in simulation
- **Frequency**: On demand
- **Reliability**: Reliable
- **Durability**: Volatile
- **Request Fields**:
  - model_state: gazebo_msgs/ModelState (model state to set)
- **Response Fields**:
  - success: bool (whether state was set successfully)
  - status_message: string (status message)

### 1.2 Physics Simulation Contracts

#### /gazebo/pause_physics
- **Type**: std_srvs/Empty
- **Purpose**: Pauses physics simulation
- **Request Fields**: None
- **Response Fields**: None

#### /gazebo/unpause_physics
- **Type**: std_srvs/Empty
- **Purpose**: Unpauses physics simulation
- **Request Fields**: None
- **Response Fields**: None

#### /gazebo/reset_simulation
- **Type**: std_srvs/Empty
- **Purpose**: Resets entire simulation to initial state
- **Request Fields**: None
- **Response Fields**: None

### 1.3 Sensor Simulation Contracts

#### /gazebo/spawn_sdf_model
- **Type**: gazebo_msgs/SpawnModel
- **Purpose**: Spawns an SDF model in the simulation
- **Request Fields**:
  - model_name: string (name of the model)
  - model_xml: string (SDF XML description)
  - robot_namespace: string (robot namespace)
  - initial_pose: geometry_msgs/Pose (initial pose)
  - reference_frame: string (reference frame)
- **Response Fields**:
  - success: bool
  - status_message: string

#### /gazebo/delete_model
- **Type**: gazebo_msgs/DeleteModel
- **Purpose**: Deletes a model from the simulation
- **Request Fields**:
  - model_name: string (name of model to delete)
- **Response Fields**:
  - success: bool
  - status_message: string

## 2. Unity Integration Contracts (Optional)

### 2.1 Unity Bridge Topic Contracts

#### /unity/robot_state
- **Type**: Custom message (UnityRobotState)
- **Purpose**: Synchronizes robot state between ROS and Unity
- **Frequency**: 60 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - joint_positions: Array<float64> (current joint positions)
  - joint_velocities: Array<float64> (current joint velocities)
  - cartesian_pose: geometry_msgs/Pose (current pose)
  - simulation_time: builtin_interfaces/Time (current sim time)

#### /unity/simulation_control
- **Type**: Custom message (UnitySimulationControl)
- **Purpose**: Controls Unity simulation parameters
- **Frequency**: On demand
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - play_pause: bool (play/pause simulation)
  - reset: bool (reset simulation)
  - time_scale: float64 (time scaling factor)
  - rendering_quality: int32 (quality level 0-3)

### 2.2 Unity Service Contracts

#### /unity/load_scene
- **Type**: Custom service (LoadUnityScene)
- **Purpose**: Loads a specific Unity scene
- **Timeout**: 10 seconds
- **Request Fields**:
  - scene_name: string (name of scene to load)
  - parameters: string (scene parameters as JSON)
- **Response Fields**:
  - success: bool
  - message: string
  - error_code: int32

#### /unity/capture_image
- **Type**: Custom service (CaptureUnityImage)
- **Purpose**: Captures image from Unity camera
- **Timeout**: 5 seconds
- **Request Fields**:
  - camera_name: string (name of camera to use)
  - width: int32 (image width)
  - height: int32 (image height)
  - format: string (image format: RGB8, RGBA8, etc.)
- **Response Fields**:
  - success: bool
  - image: sensor_msgs/Image (captured image)
  - error_code: int32

## 3. Digital Twin Synchronization Contracts

### 3.1 Real-to-Sim Synchronization

#### /digital_twin/sync_robot_state
- **Type**: Custom action (SyncRobotState)
- **Purpose**: Synchronizes real robot state to digital twin
- **Timeout**: 10 seconds default
- **Goal Fields**:
  - real_robot_state: sensor_msgs/JointState (real robot state)
  - sync_mode: string (position, velocity, effort)
  - sync_duration: Duration (duration for sync)
- **Feedback Fields**:
  - sync_progress: float64 (0.0-1.0)
  - sim_robot_state: sensor_msgs/JointState (sim robot state)
  - sync_error: float64 (current sync error)
- **Result Fields**:
  - success: bool
  - sync_time: Duration
  - final_sync_error: float64
  - error_code: int32

### 3.2 Sim-to-Real Synchronization

#### /digital_twin/validate_trajectory
- **Type**: Custom action (ValidateTrajectory)
- **Purpose**: Validates trajectory in simulation before real execution
- **Timeout**: 30 seconds default
- **Goal Fields**:
  - trajectory: trajectory_msgs/JointTrajectory (trajectory to validate)
  - validation_parameters: ValidationParameters (validation settings)
- **Feedback Fields**:
  - validation_progress: float64 (0.0-1.0)
  - collision_risk: float64 (0.0-1.0)
  - validation_warnings: Array<string>
- **Result Fields**:
  - success: bool
  - is_safe: bool
  - validation_time: Duration
  - collision_points: Array<geometry_msgs/Point>
  - error_code: int32

## 4. Message Definitions

### 4.1 Custom Service Messages

#### LoadUnityScene.srv
```
string scene_name
string parameters
---
bool success
string message
int32 error_code
```

#### CaptureUnityImage.srv
```
string camera_name
int32 width
int32 height
string format
---
bool success
sensor_msgs/Image image
int32 error_code
```

### 4.2 Custom Action Messages

#### SyncRobotState.action
```
# Goal
sensor_msgs/JointState real_robot_state
string sync_mode
duration sync_duration

# Feedback
float64 sync_progress
sensor_msgs/JointState sim_robot_state
float64 sync_error

# Result
bool success
duration sync_time
float64 final_sync_error
int32 error_code
```

#### ValidateTrajectory.action
```
# Goal
trajectory_msgs/JointTrajectory trajectory
ValidationParameters validation_parameters

# Feedback
float64 validation_progress
float64 collision_risk
string[] validation_warnings

# Result
bool success
bool is_safe
duration validation_time
geometry_msgs/Point[] collision_points
int32 error_code
```

### 4.3 Custom Message Definitions

#### UnityRobotState.msg
```
float64[] joint_positions
float64[] joint_velocities
geometry_msgs/Pose cartesian_pose
builtin_interfaces/Time simulation_time
```

#### UnitySimulationControl.msg
```
bool play_pause
bool reset
float64 time_scale
int32 rendering_quality
```

#### ValidationParameters.msg
```
float64 collision_threshold
float64 joint_limit_buffer
bool check_self_collision
bool check_environment_collision
float64 max_trajectory_deviation
```

## 5. Quality of Service (QoS) Contracts

### 5.1 Simulation Topic QoS Profiles

#### Model States Topic
- **Reliability**: Best Effort
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 50ms
- **Liveliness**: Automatic

#### Sensor Simulation Topics
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last (depth: 10)
- **Deadline**: 30ms
- **Liveliness**: Automatic

### 5.2 Service QoS Profiles

#### Simulation Control Services
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 5s
- **Liveliness**: Automatic

## 6. Performance Contracts

### 6.1 Simulation Performance
- Physics simulation must maintain real-time factor ≥ 0.8
- Rendering frame rate should maintain ≥ 30 FPS
- Model spawning should complete within 2 seconds
- Scene loading should complete within 10 seconds

### 6.2 Synchronization Performance
- Real-to-sim synchronization latency < 50ms
- Sim-to-real validation should complete within 30 seconds for complex trajectories
- State updates should occur at minimum 30Hz rate

## 7. Integration Contracts

### 7.1 Simulation-Reality Interface
- Digital twin must accurately reflect real robot kinematics
- Collision detection must match real-world physics
- Sensor simulation must approximate real sensor characteristics
- Control interfaces must be identical between sim and real

### 7.2 Cross-Module Integration
- Simulation interfaces must be compatible with Module 1 ROS 2 interfaces
- Perception data from simulation must match Module 3 Isaac requirements
- Navigation validation must support Module 4 VLA system testing

## 8. Error Handling Contracts

### 8.1 Simulation Errors
- All simulation services must return appropriate error codes
- Failed model spawns must provide specific error messages
- Physics violations must be detected and reported
- Scene loading failures must be handled gracefully

### 8.2 Synchronization Errors
- State synchronization failures must be detected and reported
- Time synchronization issues must be corrected automatically
- Network disconnections must be handled with fallback strategies

This contract ensures that all simulation and digital twin interfaces in Module 2 follow consistent, well-defined patterns that can be reliably implemented and tested.