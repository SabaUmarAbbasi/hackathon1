# Module 3: The AI-Robot Brain (NVIDIA Isaac™) - API Contracts

## Overview
This document defines the API contracts and interface specifications for Module 3: The AI-Robot Brain (NVIDIA Isaac™). These contracts ensure consistent communication patterns and interface definitions for AI-powered perception, navigation, and control systems using NVIDIA Isaac platform.

## 1. Isaac Perception Contracts

### 1.1 Camera and Sensor Interface Contracts

#### /isaac_ros/camera/image_raw
- **Type**: sensor_msgs/Image
- **Purpose**: Publishes raw camera images from Isaac-compatible sensors
- **Frequency**: 30 Hz minimum (configurable up to 60 Hz)
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - height: uint32
  - width: uint32
  - encoding: string (typically "rgb8", "bgr8", "mono8")
  - is_bigendian: uint8
  - step: uint32
  - data: Array<uint8>

#### /isaac_ros/camera/camera_info
- **Type**: sensor_msgs/CameraInfo
- **Purpose**: Publishes camera calibration and intrinsic parameters
- **Frequency**: 1 Hz (latched topic)
- **Reliability**: Reliable
- **Durability**: Transient Local
- **Data Fields**:
  - header: std_msgs/Header
  - height: uint32
  - width: uint32
  - distortion_model: string
  - D: Array<float64> (distortion coefficients)
  - K: Array<float64> (intrinsic matrix, 9 elements)
  - R: Array<float64> (rectification matrix, 9 elements)
  - P: Array<float64> (projection matrix, 12 elements)

### 1.2 AI Perception Topic Contracts

#### /isaac_ros/detection/objects
- **Type**: vision_msgs/Detection2DArray
- **Purpose**: Publishes AI-detected objects with bounding boxes
- **Frequency**: 10 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - detections: Array<vision_msgs/Detection2D>
  - image_input_stamp: builtin_interfaces/Time

#### /isaac_ros/segmentation/mask
- **Type**: sensor_msgs/Image
- **Purpose**: Publishes semantic segmentation masks
- **Frequency**: 10 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - height: uint32
  - width: uint32
  - encoding: string (typically "32SC1" for class IDs)
  - data: Array<uint8>

#### /isaac_ros/depth/pointcloud
- **Type**: sensor_msgs/PointCloud2
- **Purpose**: Publishes 3D point cloud from depth sensors
- **Frequency**: 15 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - height: uint32
  - width: uint32
  - fields: Array<sensor_msgs/PointField>
  - is_bigendian: bool
  - point_step: uint32
  - row_step: uint32
  - data: Array<uint8>
  - is_dense: bool

### 1.3 Isaac Perception Service Contracts

#### /isaac_ros/reset_detector
- **Type**: std_srvs/Empty
- **Purpose**: Resets object detection model
- **Request Fields**: None
- **Response Fields**: None

#### /isaac_ros/set_detection_threshold
- **Type**: Custom service (SetDetectionThreshold)
- **Purpose**: Sets minimum confidence threshold for object detection
- **Timeout**: 2 seconds
- **Request Fields**:
  - threshold: float64 (confidence threshold 0.0-1.0)
- **Response Fields**:
  - success: bool
  - previous_threshold: float64
  - error_code: int32

## 2. Isaac Navigation Contracts

### 2.1 Navigation Topic Contracts

#### /isaac_ros/navigation/goal
- **Type**: geometry_msgs/PoseStamped
- **Purpose**: Accepts navigation goals for the robot
- **Frequency**: On demand
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - pose: geometry_msgs/Pose

#### /isaac_ros/navigation/path
- **Type**: nav_msgs/Path
- **Purpose**: Publishes planned navigation path
- **Frequency**: 5 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - poses: Array<geometry_msgs/PoseStamped>

#### /isaac_ros/navigation/velocity
- **Type**: geometry_msgs/Twist
- **Purpose**: Publishes current navigation velocity commands
- **Frequency**: 50 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - linear: geometry_msgs/Vector3
  - angular: geometry_msgs/Vector3

### 2.2 Navigation Action Contracts

#### /isaac_ros/navigation/compute_path_to_pose
- **Type**: nav2_msgs/action/ComputePathToPose
- **Purpose**: Computes path to specified pose using Isaac navigation
- **Timeout**: 30 seconds default
- **Goal Fields**:
  - goal: geometry_msgs/PoseStamped
  - planner_id: string (planner algorithm to use)
  - use_start: bool (whether to use current pose as start)
  - start: geometry_msgs/PoseStamped (optional start pose)
- **Feedback Fields**:
  - remaining_distance: float64
  - estimated_time_remaining: Duration
- **Result Fields**:
  - result: nav2_msgs/action/ComputePathToPose_Result
  - error_code: int32

#### /isaac_ros/navigation/follow_path
- **Type**: nav2_msgs/action/FollowPath
- **Purpose**: Follows a computed path using Isaac navigation
- **Timeout**: 300 seconds default
- **Goal Fields**:
  - path: nav_msgs/Path
  - controller_id: string (controller algorithm to use)
  - goal_checker_id: string (goal checker to use)
- **Feedback Fields**:
  - distance_remaining: float64
  - velocity: geometry_msgs/Twist
  - global_plan: nav_msgs/Path
- **Result Fields**:
  - result: nav2_msgs/action/FollowPath_Result
  - error_code: int32

#### /isaac_ros/navigation/navigate_to_pose
- **Type**: nav2_msgs/action/NavigateToPose
- **Purpose**: Full navigation from current pose to goal pose
- **Timeout**: 600 seconds default
- **Goal Fields**:
  - pose: geometry_msgs/PoseStamped
  - behavior_tree: string (BT to use for navigation)
- **Feedback Fields**:
  - current_pose: geometry_msgs/PoseStamped
  - distance_remaining: float64
  - estimated_time_remaining: Duration
  - navigation_warning: string
- **Result Fields**:
  - result: nav2_msgs/action/NavigateToPose_Result
  - error_code: int32

### 2.3 Map and Localization Contracts

#### /isaac_ros/localization/amcl_pose
- **Type**: geometry_msgs/PoseWithCovarianceStamped
- **Purpose**: Publishes robot pose estimate from AMCL
- **Frequency**: 10 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - pose: geometry_msgs/PoseWithCovariance

#### /isaac_ros/map/occupancy_grid
- **Type**: nav_msgs/OccupancyGrid
- **Purpose**: Publishes occupancy grid map
- **Frequency**: 1 Hz (latched topic)
- **Reliability**: Reliable
- **Durability**: Transient Local
- **Data Fields**:
  - header: std_msgs/Header
  - info: nav_msgs/MapMetaData
  - data: Array<int8>

## 3. Isaac AI Processing Contracts

### 3.1 AI Model Interface Contracts

#### /isaac_ros/ai/load_model
- **Type**: Custom service (LoadAIModel)
- **Purpose**: Loads AI model for inference
- **Timeout**: 60 seconds
- **Request Fields**:
  - model_name: string (name of model to load)
  - model_path: string (path to model file)
  - model_type: string (classification, detection, segmentation, etc.)
  - gpu_id: int32 (GPU to use, -1 for auto-select)
- **Response Fields**:
  - success: bool
  - model_id: string
  - load_time: Duration
  - error_code: int32

#### /isaac_ros/ai/inference
- **Type**: Custom action (RunInference)
- **Purpose**: Runs AI inference on input data
- **Timeout**: 10 seconds default
- **Goal Fields**:
  - input_data: sensor_msgs/Image (input image)
  - model_id: string (model to use for inference)
  - inference_parameters: InferenceParameters (inference settings)
- **Feedback Fields**:
  - inference_progress: float64 (0.0-1.0)
  - gpu_utilization: float64 (0.0-1.0)
- **Result Fields**:
  - success: bool
  - output_data: AIOutput (inference results)
  - inference_time: Duration
  - error_code: int32

### 3.2 Isaac Manipulation Contracts

#### /isaac_ros/manipulation/grasp
- **Type**: Custom action (ExecuteGrasp)
- **Purpose**: Executes grasp action using Isaac manipulation
- **Timeout**: 60 seconds default
- **Goal Fields**:
  - target_object: vision_msgs/Detection2D (object to grasp)
  - grasp_pose: geometry_msgs/PoseStamped (grasp pose)
  - grasp_parameters: GraspParameters (grasp settings)
- **Feedback Fields**:
  - execution_state: string (approach, grasp, lift, etc.)
  - gripper_position: float64
  - grasp_success_probability: float64
- **Result Fields**:
  - success: bool
  - grasp_successful: bool
  - execution_time: Duration
  - error_code: int32

## 4. Message Definitions

### 4.1 Custom Service Messages

#### SetDetectionThreshold.srv
```
float64 threshold
---
bool success
float64 previous_threshold
int32 error_code
```

#### LoadAIModel.srv
```
string model_name
string model_path
string model_type
int32 gpu_id
---
bool success
string model_id
duration load_time
int32 error_code
```

### 4.2 Custom Action Messages

#### RunInference.action
```
# Goal
sensor_msgs/Image input_data
string model_id
InferenceParameters inference_parameters

# Feedback
float64 inference_progress
float64 gpu_utilization

# Result
bool success
AIOutput output_data
duration inference_time
int32 error_code
```

#### ExecuteGrasp.action
```
# Goal
vision_msgs/Detection2D target_object
geometry_msgs/PoseStamped grasp_pose
GraspParameters grasp_parameters

# Feedback
string execution_state
float64 gripper_position
float64 grasp_success_probability

# Result
bool success
bool grasp_successful
duration execution_time
int32 error_code
```

### 4.3 Custom Message Definitions

#### InferenceParameters.msg
```
float64 confidence_threshold
bool use_tensorrt
int32 batch_size
bool use_fp16
string[] output_layers
```

#### AIOutput.msg
```
string model_name
builtin_interfaces/Time inference_time
float64 inference_duration
string[] labels
float64[] confidences
geometry_msgs/Point[] locations
sensor_msgs/Image output_image
```

#### GraspParameters.msg
```
float64 approach_distance
float64 lift_distance
float64 grasp_width
float64 grasp_force
bool use_vision_guidance
float64 vision_tolerance
```

## 5. Quality of Service (QoS) Contracts

### 5.1 Perception Topic QoS Profiles

#### Camera Topics
- **Reliability**: Best Effort (for performance)
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 100ms
- **Liveliness**: Automatic

#### Detection Topics
- **Reliability**: Reliable (for accuracy)
- **Durability**: Volatile
- **History**: Keep Last (depth: 5)
- **Deadline**: 200ms
- **Liveliness**: Automatic

### 5.2 Navigation Topic QoS Profiles

#### Velocity Commands
- **Reliability**: Reliable (safety critical)
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 50ms
- **Liveliness**: Automatic

#### Navigation Goals
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 5s
- **Liveliness**: Automatic

## 6. Performance Contracts

### 6.1 AI Inference Performance
- Object detection: < 50ms per frame on RTX 3080
- Semantic segmentation: < 100ms per frame on RTX 3080
- Model loading: < 30 seconds for standard models
- GPU memory usage: < 80% of available memory

### 6.2 Navigation Performance
- Path planning: < 2 seconds for complex environments
- Local path following: < 10ms control loop
- Localization update rate: > 10 Hz
- Position accuracy: < 5cm in known environments

## 7. Hardware Acceleration Contracts

### 7.1 GPU Requirements
- Minimum: NVIDIA GPU with CUDA compute capability 6.0+
- Recommended: RTX series for optimal TensorRT performance
- Memory: Minimum 8GB VRAM for complex models
- Driver: CUDA 11.0+ compatible drivers

### 7.2 Isaac ROS Node Performance
- All Isaac ROS nodes must support hardware acceleration
- Fallback to CPU processing when GPU unavailable
- Automatic resource management and allocation
- Performance monitoring and reporting

## 8. Integration Contracts

### 8.1 Cross-Module Integration
- Perception outputs must be compatible with Module 1 ROS 2 interfaces
- Navigation systems must integrate with Module 2 simulation validation
- AI processing must support Module 4 VLA system requirements
- Sensor data formats must match standard ROS 2 message types

### 8.2 Isaac-Specific Integration
- Isaac Sim compatibility for simulation testing
- Isaac ROS Gardens for development workflows
- Isaac Mission Control for system management
- Isaac Sight for visualization and debugging

## 9. Error Handling Contracts

### 9.1 AI Processing Errors
- Model loading failures must be reported with specific error codes
- Inference timeouts must trigger fallback behaviors
- GPU memory exhaustion must be handled gracefully
- Data format mismatches must be detected and reported

### 9.2 Navigation Errors
- Obstacle detection failures must trigger safe stops
- Localization failures must trigger relocalization attempts
- Path planning failures must provide alternative strategies
- Goal reaching failures must report specific reasons

This contract ensures that all Isaac AI and navigation interfaces in Module 3 follow consistent, well-defined patterns that can be reliably implemented and tested.