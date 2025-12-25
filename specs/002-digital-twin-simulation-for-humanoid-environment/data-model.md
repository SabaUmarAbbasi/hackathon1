# Module 2: The Digital Twin (Gazebo & Unity) - Data Model

## Overview
This document defines the data models and structures relevant to the Digital Twin module, including simulation entities, visualization components, and communication patterns between Gazebo, Unity, and ROS 2 systems.

## Core Entities

### 1. Simulation Environment Model

#### Environment Definition
```
Environment {
  id: string
  name: string
  description: string
  physics_properties: PhysicsProperties
  world_objects: [WorldObject]
  lighting: LightingConfiguration
  plugins: [Plugin]
}
```

#### Physics Properties
```
PhysicsProperties {
  engine: "ode" | "bullet" | "dart" | "simbody"
  max_step_size: float  // in seconds (e.g., 0.001)
  real_time_factor: float  // (e.g., 1.0 for real-time)
  real_time_update_rate: float  // in Hz (e.g., 1000)
  gravity: Vector3  // default: [0, 0, -9.81]
}
```

#### World Object
```
WorldObject {
  id: string
  name: string
  type: "model" | "light" | "ground_plane"
  pose: Pose
  static: boolean
  model_uri?: string  // for model type
  light_properties?: LightProperties  // for light type
}
```

#### Pose
```
Pose {
  position: Vector3  // [x, y, z]
  orientation: Quaternion  // [x, y, z, w]
}
```

### 2. Robot Simulation Model

#### Robot Definition
```
Robot {
  id: string
  name: string
  urdf_path: string
  sdf_path?: string
  initial_pose: Pose
  joints: [Joint]
  links: [Link]
  sensors: [Sensor]
  plugins: [GazeboPlugin]
}
```

#### Joint
```
Joint {
  name: string
  type: "revolute" | "prismatic" | "fixed" | "continuous" | "floating" | "planar"
  parent_link: string
  child_link: string
  axis: Axis
  limits?: JointLimits
}
```

#### Link
```
Link {
  name: string
  inertial: Inertial
  visual: [Visual]
  collision: [Collision]
}
```

#### Sensor
```
Sensor {
  name: string
  type: "camera" | "depth_camera" | "lidar" | "imu" | "force_torque" | "gps"
  pose: Pose
  parent_link: string
  topic: string
  update_rate: float
  sensor_properties: object  // type-specific properties
}
```

### 3. Visualization Model

#### Unity Scene Structure
```
UnityScene {
  id: string
  name: string
  description: string
  robot_prefabs: [RobotPrefab]
  environment_assets: [EnvironmentAsset]
  lighting_setup: UnityLighting
  materials: [UnityMaterial]
  cameras: [UnityCamera]
}
```

#### Robot Prefab
```
RobotPrefab {
  id: string
  name: string
  asset_path: string
  robot_definition_ref: string  // references Robot model
  joint_visualizations: [JointVisualization]
  sensor_visualizations: [SensorVisualization]
}
```

#### Joint Visualization
```
JointVisualization {
  joint_name: string
  visual_object: UnityObject
  animation_config: AnimationConfig
}
```

### 4. ROS 2 Communication Model

#### Topic Definition
```
Topic {
  name: string
  type: string  // ROS message type
  qos_profile: QoSProfile
  publishers: [Node]
  subscribers: [Node]
}
```

#### QoS Profile
```
QoSProfile {
  reliability: "reliable" | "best_effort"
  durability: "volatile" | "transient_local"
  history: "keep_last" | "keep_all"
  depth: integer
}
```

#### ROS 2 Node
```
Node {
  name: string
  namespace: string
  topics: [Topic]
  services: [Service]
  actions: [Action]
}
```

### 5. Digital Twin Synchronization Model

#### State Synchronization
```
SynchronizationChannel {
  source: "gazebo" | "unity" | "real_robot"
  target: "gazebo" | "unity" | "real_robot"
  data_type: "robot_state" | "sensor_data" | "environment_state"
  update_rate: float
  transformation: CoordinateTransformation
  filtering: DataFilter
}
```

#### Robot State
```
RobotState {
  timestamp: float
  joint_states: [JointState]
  robot_pose: Pose
  sensor_readings: [SensorReading]
  control_commands: [ControlCommand]
}
```

#### Joint State
```
JointState {
  joint_name: string
  position: float
  velocity: float
  effort: float
}
```

### 6. Visualization Data Model

#### Visualization Configuration
```
VisualizationConfig {
  rendering_pipeline: "urp" | "hdrp" | "builtin"
  quality_settings: QualitySettings
  interaction_modes: [InteractionMode]
  display_options: DisplayOptions
}
```

#### Quality Settings
```
QualitySettings {
  anti_aliasing: "none" | "fxaa" | "msaa_2x" | "msaa_4x" | "msaa_8x"
  shadows: "off" | "hard" | "soft"
  reflection: "off" | "realtime" | "baked"
  post_processing: boolean
  texture_resolution: "low" | "medium" | "high" | "ultra"
}
```

### 7. Simulation Validation Model

#### Validation Criteria
```
ValidationCriteria {
  simulation_accuracy: AccuracyMetrics
  performance_metrics: PerformanceMetrics
  consistency_checks: [ConsistencyCheck]
}
```

#### Accuracy Metrics
```
AccuracyMetrics {
  position_tolerance: float  // in meters
  orientation_tolerance: float  // in radians
  velocity_tolerance: float  // in m/s
  force_tolerance: float  // in Newtons
  timing_accuracy: float  // in seconds
}
```

## Data Flow Patterns

### 1. Sensor Data Flow
```
[Real Robot Sensors] ↔ [ROS 2 Topics] ↔ [Gazebo Sensors] ↔ [Unity Visualization]
```

### 2. Control Command Flow
```
[Unity Interface] → [ROS 2 Commands] → [Gazebo Simulation] → [Real Robot]
```

### 3. State Synchronization
```
[Robot State Estimator] → [ROS 2 State Topics] → [Gazebo Simulation] → [Unity Visualization]
```

## Validation and Consistency Rules

### 1. Coordinate System Consistency
- All coordinate transformations between ROS, Gazebo, and Unity must be validated
- Unit consistency across all spatial measurements
- Time synchronization protocols enforced

### 2. Data Type Compatibility
- ROS message types must match between publishers and subscribers
- Sensor data types must be compatible between simulation and visualization
- Joint limit constraints must be consistent across all systems

### 3. Performance Constraints
- Update rates must be achievable in real-time
- Memory usage must stay within target platform limits
- Network bandwidth requirements must be within available capacity

## Relationships and Dependencies

### Simulation-Visualization Mapping
- Each Gazebo model has corresponding Unity visualization assets
- Sensor data from Gazebo drives Unity visualization elements
- Robot kinematics in Gazebo synchronized with Unity representations

### Communication Dependencies
- Unity visualization depends on ROS 2 state topics from Gazebo
- Gazebo simulation may depend on Unity user inputs for interaction
- Real robot integration depends on consistent message formats

This data model provides the foundation for implementing the Digital Twin system with proper synchronization between Gazebo physics simulation and Unity visualization through ROS 2 communication.