---
sidebar_position: 2
---

import ChapterActions from '@site/src/components/ChapterActions/ChapterActions';

# Chapter 2: Voice-to-Action with LLMs

<ChapterActions />

## Speech recognition using OpenAI Whisper

OpenAI Whisper has revolutionized speech recognition by providing robust, multilingual capabilities that work well in diverse acoustic environments. For robotics applications, Whisper offers several key advantages:

### Robustness in Noisy Environments
- Handles background noise common in real-world settings
- Works with various microphone types and audio qualities
- Maintains accuracy across different speakers and accents

### Real-time Processing Capabilities
While Whisper is typically used for batch processing, it can be adapted for streaming applications:
- Chunked audio processing for near real-time response
- Confidence scoring for reliable transcription quality
- Language detection for multilingual environments

### Integration with Robotic Systems
Whisper can be integrated into robotic architectures through:

```python
# Example Whisper integration with ROS 2
import whisper
import rclpy
from std_msgs.msg import String

class VoiceCommandNode:
    def __init__(self):
        # Load Whisper model
        self.model = whisper.load_model("base")

    def process_audio(self, audio_data):
        # Convert audio to appropriate format
        audio_array = self.preprocess_audio(audio_data)

        # Transcribe using Whisper
        result = self.model.transcribe(audio_array)
        return result["text"]
```

## Natural language understanding for robot commands

Natural Language Understanding (NLU) bridges the gap between raw speech transcriptions and actionable robot commands. This involves several layers of processing:

### Intent Recognition
Identifying the user's goal from the spoken command:
- "Bring me the red mug" → FETCH_OBJECT intent
- "Go to the kitchen" → NAVIGATE_TO_LOCATION intent
- "Pick up the book" → GRASP_OBJECT intent

### Entity Extraction
Identifying specific objects, locations, or parameters:
- Object: "red mug", "book", "coffee"
- Location: "kitchen", "table", "bedroom"
- Parameters: "slowly", "carefully", "immediately"

### Contextual Resolution
Handling references and maintaining dialogue context:
- Pronouns: "it", "that", "the one I mentioned"
- Spatial references: "over there", "on your left"
- Temporal context: "like before", "as you did earlier"

### Example NLU Pipeline
```python
class NaturalLanguageProcessor:
    def __init__(self):
        self.intent_classifier = IntentClassifier()
        self.entity_extractor = EntityExtractor()
        self.context_resolver = ContextResolver()

    def process_command(self, text, context):
        # Classify intent
        intent = self.intent_classifier.classify(text)

        # Extract entities
        entities = self.entity_extractor.extract(text)

        # Resolve context-dependent references
        resolved_entities = self.context_resolver.resolve(
            entities, context
        )

        return {
            'intent': intent,
            'entities': resolved_entities,
            'original_text': text
        }
```

## Translating human instructions into ROS 2 actions

The translation layer converts high-level natural language commands into executable ROS 2 action calls. This involves:

### Action Mapping
Mapping intents to ROS 2 action servers:
- FETCH_OBJECT → `/manipulation/grasp` action
- NAVIGATE_TO_LOCATION → `/navigation/goal` action
- FOLLOW_PERSON → `/tracking/follow` action

### Parameter Generation
Converting extracted entities into action parameters:
- Object descriptions become object recognition parameters
- Locations become navigation goals
- Qualifiers become execution constraints

### Example Translation System
```python
class CommandTranslator:
    def __init__(self):
        self.action_client = ActionClient()

    def translate_and_execute(self, nlu_result):
        intent = nlu_result['intent']
        entities = nlu_result['entities']

        if intent == 'FETCH_OBJECT':
            return self.translate_fetch(entities)
        elif intent == 'NAVIGATE_TO_LOCATION':
            return self.translate_navigate(entities)
        # ... other intents

    def translate_fetch(self, entities):
        # Create grasp action goal
        goal = GraspAction.Goal()
        goal.object_description = entities.get('object', '')
        goal.preferred_hand = entities.get('hand', 'right')

        # Send to action server
        future = self.action_client.send_goal_async(goal)
        return future
```

## Safety and constraint handling in voice-controlled robots

Voice-controlled robots must implement multiple safety layers to ensure safe operation:

### Command Validation
- **Semantic Validation**: Ensure commands make logical sense
- **Physical Feasibility**: Verify the robot can actually perform the requested action
- **Safety Assessment**: Check for potential risks to humans or environment

### Example Safety Validator
```python
class SafetyValidator:
    def validate_command(self, command, robot_state, environment):
        # Check semantic validity
        if not self.is_semantically_valid(command):
            return False, "Command doesn't make sense"

        # Check physical feasibility
        if not self.is_physically_possible(command, robot_state):
            return False, "Command is physically impossible"

        # Check safety constraints
        risks = self.assess_safety_risks(command, environment)
        if risks:
            return False, f"Safety risks identified: {risks}"

        return True, "Command is safe"

    def is_semantically_valid(self, command):
        # Implement semantic validation logic
        pass

    def is_physically_possible(self, command, robot_state):
        # Check robot kinematic/dynamic constraints
        pass

    def assess_safety_risks(self, command, environment):
        # Analyze potential safety risks
        pass
```

### Constraint Enforcement
- **Kinematic Limits**: Respecting joint angle and velocity constraints
- **Dynamic Limits**: Managing forces and torques safely
- **Environmental Constraints**: Avoiding collisions and restricted areas
- **Temporal Constraints**: Managing execution time and deadlines

### Emergency Protocols
- **Stop Commands**: Immediate halt for safety-critical situations
- **Override Mechanisms**: Human override for unexpected behaviors
- **Safe States**: Return to safe configurations when needed

### User Feedback and Confirmation
- **Command Echo**: Repeat understood commands for confirmation
- **Execution Updates**: Provide status during action execution
- **Failure Reporting**: Clear communication when commands fail

This comprehensive approach ensures that voice-controlled robots can safely and effectively respond to human commands while maintaining robust safety standards.