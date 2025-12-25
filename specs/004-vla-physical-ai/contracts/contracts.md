# Module 4: Vision-Language-Action (VLA) - API Contracts

## Overview
This document defines the API contracts and interface specifications for Module 4: Vision-Language-Action (VLA). These contracts ensure consistent communication patterns and interface definitions for Vision-Language-Action systems that integrate perception, language understanding, and robotic action in humanoid robots.

## 1. Voice Recognition and Processing Contracts

### 1.1 Speech Recognition Topic Contracts

#### /vla/audio/input
- **Type**: audio_common_msgs/AudioData
- **Purpose**: Receives raw audio input for speech recognition
- **Frequency**: 16 kHz sampling rate
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - audio_data: Array<uint8> (raw audio samples)
  - channel_count: uint8
  - sampling_rate: uint32
  - sample_bits: uint8
  - layout: uint8

#### /vla/speech/transcription
- **Type**: std_msgs/String
- **Purpose**: Publishes speech-to-text transcription results
- **Frequency**: On speech completion (typically 1-5 Hz)
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - data: string (transcribed text)
  - confidence: float64 (confidence score 0.0-1.0)
  - language: string (detected language code)

#### /vla/speech/voice_activity
- **Type**: std_msgs/Bool
- **Purpose**: Publishes voice activity detection
- **Frequency**: 100 Hz
- **Reliability**: Best Effort
- **Durability**: Volatile
- **Data Fields**:
  - data: bool (true if voice activity detected)

### 1.2 Speech Recognition Service Contracts

#### /vla/speech/set_recognition_language
- **Type**: Custom service (SetRecognitionLanguage)
- **Purpose**: Sets language for speech recognition
- **Timeout**: 5 seconds
- **Request Fields**:
  - language_code: string (BCP-47 language code, e.g., "en-US", "es-ES")
- **Response Fields**:
  - success: bool
  - previous_language: string
  - error_code: int32

#### /vla/speech/reset_recognition_model
- **Type**: std_srvs/Empty
- **Purpose**: Resets speech recognition model
- **Request Fields**: None
- **Response Fields**: None

## 2. Natural Language Understanding Contracts

### 2.1 NLU Topic Contracts

#### /vla/nlu/processed_command
- **Type**: Custom message (ProcessedCommand)
- **Purpose**: Publishes processed natural language commands
- **Frequency**: On command processing (typically 0.1-1 Hz)
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - header: std_msgs/Header
  - original_text: string (original command text)
  - intent: string (classified intent)
  - entities: Array<Entity> (extracted entities)
  - confidence: float64 (overall confidence 0.0-1.0)
  - context: CommandContext (dialogue context)

#### /vla/nlu/entity_annotations
- **Type**: Custom message (EntityAnnotations)
- **Purpose**: Publishes detailed entity annotations
- **Frequency**: On command processing
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - entities: Array<Entity>
  - confidence_threshold: float64
  - processing_time: Duration

### 2.2 NLU Service Contracts

#### /vla/nlu/classify_intent
- **Type**: Custom service (ClassifyIntent)
- **Purpose**: Classifies intent from text command
- **Timeout**: 2 seconds
- **Request Fields**:
  - text: string (input text to classify)
  - context: CommandContext (dialogue context)
- **Response Fields**:
  - success: bool
  - intent: string (classified intent)
  - confidence: float64 (confidence score)
  - entities: Array<Entity>
  - error_code: int32

#### /vla/nlu/extract_entities
- **Type**: Custom service (ExtractEntities)
- **Purpose**: Extracts named entities from text
- **Timeout**: 1 second
- **Request Fields**:
  - text: string (input text)
  - entity_types: Array<string> (specific entity types to extract)
- **Response Fields**:
  - success: bool
  - entities: Array<Entity>
  - error_code: int32

## 3. Vision-Language Integration Contracts

### 3.1 Multimodal Processing Topic Contracts

#### /vla/vision_language/embeddings
- **Type**: Custom message (MultimodalEmbeddings)
- **Purpose**: Publishes multimodal embeddings from vision-language models
- **Frequency**: 5 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - visual_embeddings: Array<float64> (visual feature embeddings)
  - text_embeddings: Array<float64> (text feature embeddings)
  - fusion_embeddings: Array<float64> (fused multimodal embeddings)
  - confidence_scores: Array<float64> (confidence for each embedding)

#### /vla/vision_language/grounding
- **Type**: Custom message (VisualGrounding)
- **Purpose**: Publishes visual grounding results
- **Frequency**: 2 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - text_query: string (text query for grounding)
  - bounding_boxes: Array<geometry_msgs/Polygon> (grounded regions)
  - confidence_scores: Array<float64> (confidence for each region)
  - object_ids: Array<string> (corresponding object IDs)

### 3.2 Vision-Language Service Contracts

#### /vla/vision_language/retrieve_objects
- **Type**: Custom service (RetrieveObjects)
- **Purpose**: Retrieves objects matching text description
- **Timeout**: 5 seconds
- **Request Fields**:
  - text_description: string (description of desired objects)
  - confidence_threshold: float64 (minimum confidence)
  - max_objects: int32 (maximum number of objects to return)
- **Response Fields**:
  - success: bool
  - objects: Array<RetrievedObject>
  - error_code: int32

#### /vla/vision_language/ground_text
- **Type**: Custom service (GroundText)
- **Purpose**: Grounds text in visual scene
- **Timeout**: 3 seconds
- **Request Fields**:
  - text: string (text to ground)
  - visual_context: sensor_msgs/Image (visual context)
- **Response Fields**:
  - success: bool
  - bounding_boxes: Array<geometry_msgs/Polygon>
  - confidence_scores: Array<float64>
  - error_code: int32

## 4. Large Language Model Integration Contracts

### 4.1 LLM Interface Topic Contracts

#### /vla/llm/response
- **Type**: Custom message (LLMResponse)
- **Purpose**: Publishes LLM responses for VLA tasks
- **Frequency**: On LLM completion (typically 0.01-0.1 Hz)
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - response_text: string (LLM response text)
  - action_plan: Array<PlanStep> (structured action plan)
  - confidence: float64 (overall confidence)
  - reasoning: string (LLM reasoning explanation)
  - processing_time: Duration

#### /vla/llm/thought_process
- **Type**: std_msgs/String
- **Purpose**: Publishes LLM thought process (for debugging)
- **Frequency**: On LLM reasoning
- **Reliability**: Best Effort
- **Durability**: Volatile
- **Data Fields**:
  - data: string (thought process text)

### 4.2 LLM Service Contracts

#### /vla/llm/generate_plan
- **Type**: Custom service (GeneratePlan)
- **Purpose**: Generates action plan from natural language
- **Timeout**: 30 seconds
- **Request Fields**:
  - goal_description: string (high-level goal)
  - context: VLAContext (current environment and robot state)
  - max_steps: int32 (maximum plan steps)
- **Response Fields**:
  - success: bool
  - plan: Array<PlanStep>
  - confidence: float64
  - reasoning: string
  - processing_time: Duration
  - error_code: int32

#### /vla/llm/validate_command
- **Type**: Custom service (ValidateCommand)
- **Purpose**: Validates natural language command for safety
- **Timeout**: 5 seconds
- **Request Fields**:
  - command: string (command to validate)
  - context: VLAContext (current context)
- **Response Fields**:
  - is_safe: bool
  - safety_issues: Array<string>
  - confidence: float64
  - error_code: int32

## 5. Action Planning and Execution Contracts

### 5.1 VLA Action Contracts

#### /vla/action/execute_plan
- **Type**: Custom action (ExecuteVLAPlan)
- **Purpose**: Executes a VLA plan with language guidance
- **Timeout**: 600 seconds default
- **Goal Fields**:
  - original_command: string (original natural language command)
  - action_plan: Array<PlanStep> (structured action plan)
  - execution_context: VLAContext (execution context)
  - safety_constraints: SafetyConstraints (safety parameters)
- **Feedback Fields**:
  - current_step: int32
  - step_progress: float64 (0.0-1.0)
  - execution_status: string (current status)
  - safety_confidence: float64 (current safety confidence)
- **Result Fields**:
  - success: bool
  - completed_steps: int32
  - execution_time: Duration
  - error_code: int32
  - error_message: string

#### /vla/action/decompose_task
- **Type**: Custom action (DecomposeTask)
- **Purpose**: Decomposes high-level task into executable steps
- **Timeout**: 60 seconds default
- **Goal Fields**:
  - high_level_goal: string (natural language goal)
  - environment_context: EnvironmentContext (environment info)
  - robot_capabilities: RobotCapabilities (robot capabilities)
- **Feedback Fields**:
  - decomposition_progress: float64 (0.0-1.0)
  - intermediate_steps: Array<PlanStep>
- **Result Fields**:
  - success: bool
  - decomposed_plan: Array<PlanStep>
  - reasoning: string
  - decomposition_time: Duration
  - error_code: int32

### 5.2 Safety and Constraint Contracts

#### /vla/safety/monitor
- **Type**: Custom message (SafetyStatus)
- **Purpose**: Publishes current safety status
- **Frequency**: 10 Hz minimum
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - is_safe: bool
  - safety_confidence: float64
  - detected_hazards: Array<SafetyHazard>
  - safety_violations: Array<string>
  - last_check_time: builtin_interfaces/Time

#### /vla/safety/constraints
- **Type**: Custom message (SafetyConstraints)
- **Purpose**: Defines safety constraints for VLA execution
- **Frequency**: On constraint changes
- **Reliability**: Reliable
- **Durability**: Volatile
- **Data Fields**:
  - forbidden_actions: Array<string>
  - safety_zones: Array<SafetyZone>
  - emergency_stop_conditions: Array<string>
  - human_proximity_threshold: float64

## 6. Message Definitions

### 6.1 Custom Service Messages

#### SetRecognitionLanguage.srv
```
string language_code
---
bool success
string previous_language
int32 error_code
```

#### ClassifyIntent.srv
```
string text
CommandContext context
---
bool success
string intent
float64 confidence
Entity[] entities
int32 error_code
```

#### ExtractEntities.srv
```
string text
string[] entity_types
---
bool success
Entity[] entities
int32 error_code
```

#### RetrieveObjects.srv
```
string text_description
float64 confidence_threshold
int32 max_objects
---
bool success
RetrievedObject[] objects
int32 error_code
```

#### GeneratePlan.srv
```
string goal_description
VLAContext context
int32 max_steps
---
bool success
PlanStep[] plan
float64 confidence
string reasoning
duration processing_time
int32 error_code
```

### 6.2 Custom Action Messages

#### ExecuteVLAPlan.action
```
# Goal
string original_command
PlanStep[] action_plan
VLAContext execution_context
SafetyConstraints safety_constraints

# Feedback
int32 current_step
float64 step_progress
string execution_status
float64 safety_confidence

# Result
bool success
int32 completed_steps
duration execution_time
int32 error_code
string error_message
```

#### DecomposeTask.action
```
# Goal
string high_level_goal
EnvironmentContext environment_context
RobotCapabilities robot_capabilities

# Feedback
float64 decomposition_progress
PlanStep[] intermediate_steps

# Result
bool success
PlanStep[] decomposed_plan
string reasoning
duration decomposition_time
int32 error_code
```

### 6.3 Custom Message Definitions

#### ProcessedCommand.msg
```
std_msgs/Header header
string original_text
string intent
Entity[] entities
float64 confidence
CommandContext context
```

#### Entity.msg
```
string type
string value
float64 confidence
geometry_msgs/Polygon bounding_box
string reference_id
```

#### CommandContext.msg
```
string current_dialogue_state
string user_intent
builtin_interfaces/Time timestamp
string previous_commands
string current_environment
```

#### MultimodalEmbeddings.msg
```
float64[] visual_embeddings
float64[] text_embeddings
float64[] fusion_embeddings
float64[] confidence_scores
builtin_interfaces/Time processing_time
```

#### RetrievedObject.msg
```
string object_id
string class_name
geometry_msgs/Polygon bounding_box
float64 confidence
geometry_msgs/Point3D position_3d
string properties
```

#### LLMResponse.msg
```
string response_text
PlanStep[] action_plan
float64 confidence
string reasoning
duration processing_time
builtin_interfaces/Time timestamp
```

#### PlanStep.msg
```
string step_id
string description
string action_type
string[] parameters
string[] prerequisites
string expected_outcome
duration timeout
float64 confidence
```

#### VLAContext.msg
```
RobotState robot_state
EnvironmentState environment_state
CommandContext command_context
builtin_interfaces/Time timestamp
string[] capabilities
```

#### SafetyStatus.msg
```
bool is_safe
float64 safety_confidence
SafetyHazard[] detected_hazards
string[] safety_violations
builtin_interfaces/Time last_check_time
```

#### SafetyHazard.msg
```
string hazard_type
string description
geometry_msgs/Polygon hazard_area
float64 risk_level
builtin_interfaces/Time detection_time
```

#### SafetyConstraints.msg
```
string[] forbidden_actions
SafetyZone[] safety_zones
string[] emergency_stop_conditions
float64 human_proximity_threshold
bool enable_collaborative_mode
```

#### SafetyZone.msg
```
string zone_type
geometry_msgs/Polygon boundary
bool is_restricted
string description
```

#### RobotState.msg
```
sensor_msgs/JointState joint_state
geometry_msgs/PoseStamped pose
string operational_mode
string[] capabilities
builtin_interfaces/Time timestamp
```

#### EnvironmentState.msg
```
sensor_msgs/Image[] camera_images
sensor_msgs/PointCloud2 pointcloud
geometry_msgs/Polygon[] obstacles
geometry_msgs/Polygon[] free_space
string[] detected_objects
builtin_interfaces/Time timestamp
```

#### RobotCapabilities.msg
```
string[] manipulation_actions
string[] navigation_actions
string[] perception_actions
float64[] joint_limits
float64 max_velocity
float64 max_acceleration
string[] supported_intents
```

## 7. Quality of Service (QoS) Contracts

### 7.1 VLA Topic QoS Profiles

#### Command Processing Topics
- **Reliability**: Reliable (for accuracy)
- **Durability**: Volatile
- **History**: Keep Last (depth: 5)
- **Deadline**: 5s (for command processing)
- **Liveliness**: Automatic

#### Safety Monitoring Topics
- **Reliability**: Reliable (safety critical)
- **Durability**: Volatile
- **History**: Keep Last (depth: 10)
- **Deadline**: 100ms (for safety checks)
- **Liveliness**: Automatic

### 7.2 VLA Service QoS Profiles

#### LLM Services
- **Reliability**: Reliable
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 30s (for LLM processing)
- **Liveliness**: Automatic

#### Safety Services
- **Reliability**: Reliable (safety critical)
- **Durability**: Volatile
- **History**: Keep Last (depth: 1)
- **Deadline**: 5s (for safety validation)
- **Liveliness**: Automatic

## 8. Performance Contracts

### 8.1 VLA System Performance
- Speech recognition: < 500ms latency
- Natural language understanding: < 1000ms processing
- LLM plan generation: < 10000ms for complex plans
- Action execution: Real-time with < 100ms control loop
- Safety monitoring: < 100ms response time

### 8.2 Accuracy Contracts
- Speech recognition accuracy: > 90% in quiet environments
- Intent classification accuracy: > 95% for common commands
- Entity extraction accuracy: > 90% for named entities
- Action plan success rate: > 85% for valid commands

## 9. Integration Contracts

### 9.1 Cross-Module Integration
- VLA commands must be compatible with Module 1 ROS 2 control interfaces
- Perception inputs must integrate with Module 3 Isaac perception systems
- Simulation validation must work with Module 2 digital twin systems
- All VLA outputs must follow standard ROS 2 message types

### 9.2 LLM Integration
- Support for OpenAI GPT models and open-source alternatives
- Integration with multimodal models (GPT-4V, CLIP-based systems)
- Support for local and cloud-based LLM services
- Configurable response validation and safety filtering

## 10. Safety and Security Contracts

### 10.1 Safety Constraints
- All commands must pass safety validation before execution
- Emergency stop must be available during VLA execution
- Human proximity detection must trigger safety responses
- Forbidden actions must be blocked regardless of command source

### 10.2 Security Requirements
- Natural language input must be validated for command injection
- LLM responses must be filtered for inappropriate content
- Safety constraints cannot be overridden by voice commands
- Audit logging for all VLA interactions

## 11. Error Handling Contracts

### 11.1 Natural Language Errors
- Ambiguous commands must request clarification
- Unknown intents must trigger appropriate error responses
- Entity extraction failures must provide fallback strategies
- Context management errors must reset to safe state

### 11.2 Execution Errors
- Plan execution failures must trigger recovery procedures
- Safety violations must immediately halt execution
- LLM communication failures must use cached or default responses
- Hardware failures must trigger safe robot states

This contract ensures that all Vision-Language-Action interfaces in Module 4 follow consistent, well-defined patterns that can be reliably implemented and tested.