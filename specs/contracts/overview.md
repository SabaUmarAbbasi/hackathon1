# AI-Native Textbook Project - API Contracts Overview

## Document Purpose
This document provides an overview of all API contracts across the AI-Native Textbook project modules. Each module contains specific contracts for its domain, following a consistent pattern of topic, service, and action contracts.

## Contract Directory Structure
```
specs/
├── contracts/
│   └── overview.md (this document)
├── 001-ros2-textbook/
│   └── contracts/
│       └── contracts.md (ROS 2 communication patterns)
├── 002-digital-twin-simulation-for-humanoid-environment/
│   └── contracts/
│       └── contracts.md (Simulation and digital twin interfaces)
├── 003-isaac-ai-brain/
│   └── contracts/
│       └── contracts.md (Isaac perception and navigation)
└── 004-vla-physical-ai/
    └── contracts/
        └── contracts.md (Vision-Language-Action systems)
```

## Module Contracts Summary

### Module 1: The Robotic Nervous System (ROS 2)
**Primary Focus**: Basic ROS 2 communication patterns and robot control

**Key Contracts**:
- Joint state publishing and control services
- Robot state management and trajectory execution
- Quality of Service (QoS) profiles for reliable communication
- Safety and error handling protocols

**Integration Points**:
- Standard ROS 2 message types (sensor_msgs, geometry_msgs)
- Joint trajectory control with action servers
- Real-time control with appropriate QoS settings

### Module 2: The Digital Twin (Gazebo & Unity)
**Primary Focus**: Simulation environments and digital twin synchronization

**Key Contracts**:
- Gazebo simulation interfaces and model state management
- Unity bridge for visualization and rendering
- Real-to-sim and sim-to-real synchronization
- Physics validation and collision detection

**Integration Points**:
- Gazebo ROS interfaces (gazebo_msgs)
- Simulation control services and actions
- Digital twin synchronization protocols

### Module 3: The AI-Robot Brain (NVIDIA Isaac™)
**Primary Focus**: AI-powered perception, navigation, and manipulation

**Key Contracts**:
- Isaac perception pipeline interfaces (detection, segmentation)
- Navigation system with path planning and execution
- AI model loading and inference interfaces
- Manipulation and grasp execution

**Integration Points**:
- Isaac ROS message types and actions
- GPU-accelerated processing contracts
- Standard navigation stack integration

### Module 4: Vision-Language-Action (VLA)
**Primary Focus**: Integration of vision, language, and action in embodied systems

**Key Contracts**:
- Speech recognition and natural language understanding
- Vision-language multimodal processing
- Large Language Model (LLM) integration and planning
- Safety and constraint management for VLA systems

**Integration Points**:
- Audio processing and speech-to-text interfaces
- Multimodal embedding and grounding systems
- LLM service and action contracts

## Common Contract Patterns

### 1. Topic Contract Pattern
```
/topic_namespace/message_type
- Purpose: Brief description of the topic's function
- Frequency: Publishing frequency requirements
- Reliability: Reliable or Best Effort
- Durability: Volatile or Transient Local
- Data Fields: Detailed field definitions
```

### 2. Service Contract Pattern
```
/service_namespace/service_type
- Purpose: Brief description of the service function
- Timeout: Maximum allowed response time
- Request Fields: Input parameters definition
- Response Fields: Output parameters definition
```

### 3. Action Contract Pattern
```
/action_namespace/action_type
- Purpose: Brief description of the action function
- Timeout: Maximum allowed execution time
- Goal Fields: Parameters for action initiation
- Feedback Fields: Progress updates during execution
- Result Fields: Final outcome of action execution
```

## Quality of Service (QoS) Guidelines

### Safety-Critical Topics
- Reliability: Reliable
- Durability: Volatile
- History: Keep Last (depth: 1)
- Deadline: As required by safety analysis

### Performance-Critical Topics
- Reliability: Best Effort (when possible)
- Durability: Volatile
- History: Keep Last (depth: 1)
- Deadline: As required by performance requirements

### Configuration Topics
- Reliability: Reliable
- Durability: Transient Local
- History: Keep Last (depth: 1)
- Deadline: Longer timeouts acceptable

## Cross-Module Integration Contracts

### 1. Data Format Consistency
- All modules must use standard ROS 2 message types where available
- Custom message types must be documented and validated
- Data field names and types must be consistent across modules

### 2. Interface Compatibility
- Module 2 simulation outputs must match Module 1 real robot interfaces
- Module 3 perception outputs must support Module 4 VLA requirements
- Module 4 VLA commands must work with Module 1-3 control systems

### 3. Error Handling Consistency
- Standard error code definitions across all modules
- Consistent safety response procedures
- Unified logging and monitoring interfaces

## Performance Requirements

### 1. Latency Requirements
- Control commands: < 100ms end-to-end
- Perception updates: < 100ms processing time
- Navigation planning: < 2 seconds for typical plans
- VLA command processing: < 2 seconds for simple commands

### 2. Throughput Requirements
- High-frequency topics: Up to 100Hz
- Medium-frequency topics: 10-50Hz
- Low-frequency topics: 1-10Hz
- On-demand services: As requested

## Security and Safety Considerations

### 1. Safety-Critical Interfaces
- All movement and manipulation commands require safety validation
- Emergency stop must be available on all modules
- Safety monitoring must operate independently of primary systems

### 2. Security Requirements
- Authentication for safety-critical services
- Input validation for all external interfaces
- Protection against command injection attacks

## Versioning and Compatibility

### 1. API Versioning
- Major version changes for breaking interface changes
- Minor version changes for backward-compatible additions
- Patch version changes for bug fixes and documentation updates

### 2. Backward Compatibility
- All contracts must maintain backward compatibility within major versions
- Deprecation notices must be provided 6 months before removal
- Migration paths must be documented for breaking changes

This overview provides the framework for all API contracts in the AI-Native Textbook project, ensuring consistency and integration across all modules from basic ROS 2 concepts through advanced Vision-Language-Action systems.