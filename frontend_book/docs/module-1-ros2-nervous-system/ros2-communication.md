---
sidebar_position: 3
---

import ChapterActions from '@site/src/components/ChapterActions/ChapterActions';

# Core ROS 2 Communication Primitives

<ChapterActions />

## Introduction to Communication in ROS 2

Communication is the backbone of any robotic system, and ROS 2 provides several communication mechanisms to enable different types of interactions between nodes. Understanding these primitives is crucial for building effective robotic applications, especially for humanoid robots that require coordinated behavior across multiple subsystems.

### Visual Explanation: Communication Architecture
```
┌─────────────────┐    Topic (Pub/Sub)    ┌──────────────────┐
│   Sensor Node   │ ────────────────────→ │  Processing Node │
│ (Camera, IMU)   │                       │ (Perception)     │
└─────────────────┘                       └──────────────────┘
         │                                         │
         │ Service (Req/Resp)                      │ Action (Goal/Feedback/Result)
         ↓                                         ↓
┌─────────────────┐                    ┌──────────────────┐
│  Control Node   │ ←───────────────── │  Action Server   │
│ (Navigation,    │   ←─────────────── │ (Arm Control,    │
│  Manipulation)  │   Service Call     │  Walking, etc.)  │
└─────────────────┘                    └──────────────────┘
```

## Nodes: The Building Blocks of ROS 2

A **Node** is the fundamental unit of computation in ROS 2. It's a process that performs computation and can communicate with other nodes. In humanoid robotics, different nodes might handle:

- Sensor data processing
- Motion planning
- Control algorithms
- Perception systems
- User interfaces

### Node Lifecycle Deep-Dive
Nodes in ROS 2 have a well-defined lifecycle with states:
- **Unconfigured**: Node exists but not yet configured
- **Inactive**: Configured but not executing
- **Active**: Running and executing callbacks
- **Finalized**: Cleaned up and ready for destruction

Here's a simple example of a ROS 2 node in Python using rclpy:

```python
import rclpy
from rclpy.node import Node

class MinimalPublisher(Node):

    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World: %d' % self.i
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Real-World Example: Humanoid Sensor Node
In a humanoid robot like the HRP-4, sensor nodes might include:
- Joint state publisher (publishing joint angles)
- IMU data publisher (providing balance information)
- Camera image publisher (for visual perception)
- Force/torque sensor publisher (for contact detection)

## Topics: Publisher-Subscriber Communication

**Topics** implement a publish-subscribe communication pattern where data flows from publishers to subscribers. This is ideal for continuous data streams like sensor readings, robot state, or control commands.

### Publisher-Subscriber Model Deep-Dive

The publisher-subscriber model works as follows:
1. Publishers send messages to a topic
2. Subscribers receive messages from a topic
3. The ROS 2 middleware (DDS) handles message routing
4. Multiple publishers and subscribers can exist for the same topic

**Visual Explanation: Topic Communication Flow**
```
Publisher 1 ──┐
              ├── Topic: /sensor_data ──→ Subscriber 1 (Perception)
Publisher 2 ──┤                         Subscriber 2 (Logging)
              │                         Subscriber 3 (Safety Monitor)
Publisher 3 ──┘
```

Here's an example of a subscriber node:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalSubscriber(Node):

    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Quality of Service (QoS) in Topics Deep-Dive

ROS 2 allows you to configure how messages are handled using Quality of Service profiles:

- **Reliability**: Reliable (all messages delivered) or Best Effort (messages may be dropped)
- **Durability**: Volatile (only new messages) or Transient Local (includes past messages)
- **History**: Keep All or Keep Last N messages
- **Depth**: Number of messages to keep in history

**QoS Configuration Examples for Humanoid Robotics:**

For critical control commands (e.g., joint positions):
```python
from rclpy.qos import QoSProfile, ReliabilityPolicy, DurabilityPolicy

# Critical control data - must be delivered
control_qos = QoSProfile(
    depth=1,  # Only keep latest command
    reliability=ReliabilityPolicy.RELIABLE,
    durability=DurabilityPolicy.VOLATILE
)
```

For sensor data (e.g., camera images):
```python
# Sensor data - latest values more important than all values
sensor_qos = QoSProfile(
    depth=5,  # Keep last 5 images
    reliability=ReliabilityPolicy.BEST_EFFORT,
    durability=DurabilityPolicy.VOLATILE
)
```

## Services: Request-Response Communication

**Services** provide a request-response communication pattern, suitable for operations that require a direct response. This is useful for:

- Setting parameters
- Triggering specific actions
- Requesting current state information
- Error handling and recovery

### Service Architecture Deep-Dive
```
┌─────────────────┐    Service Request    ┌──────────────────┐
│   Client Node   │ ────────────────────→ │   Service Server │
│ (Main Control)  │                       │ (Configuration)  │
└─────────────────┘ ←───────────────────  └──────────────────┘
                              Service Response
```

Here's an example of a service server:

```python
from example_interfaces.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class MinimalService(Node):

    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info('Incoming request\na: %d b: %d' % (request.a, request.b))
        return response

def main(args=None):
    rclpy.init(args=args)
    minimal_service = MinimalService()
    rclpy.spin(minimal_service)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

And a corresponding client:

```python
from example_interfaces.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class MinimalClientAsync(Node):

    def __init__(self):
        super().__init__('minimal_client_async')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        self.future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, self.future)
        return self.future.result()

def main(args=None):
    rclpy.init(args=args)
    minimal_client = MinimalClientAsync()
    response = minimal_client.send_request(1, 2)
    minimal_client.get_logger().info(
        'Result of add_two_ints: for %d + %d = %d' %
        (1, 2, response.sum))
    minimal_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Real-World Service Example: Humanoid Robot Configuration
In humanoid robotics, services are commonly used for:
- `set_mode`: Switching between walking, standing, or manipulation modes
- `reset_robot`: Emergency reset of all controllers
- `calibrate_sensors`: Calibrating IMU or force/torque sensors
- `load_trajectory`: Loading predefined motion sequences

## Actions: Goal-Feedback-Result Communication

**Actions** are designed for long-running tasks that provide feedback during execution. They're perfect for:

- Navigation goals
- Manipulation tasks
- Complex motion sequences
- Any task that takes time and needs status updates

### Action Architecture Deep-Dive
```
┌─────────────────┐    Goal Request      ┌──────────────────┐
│   Action Client │ ───────────────────→ │   Action Server  │
│ (High-level     │                      │ (Low-level       │
│  Controller)    │ ←──────────────────  │   Controller)    │
└─────────────────┘   Result Response    └──────────────────┘
                           │
                           │ Feedback (Progress Updates)
                           ↓
                    ┌──────────────────┐
                    │  Feedback Topic  │
                    │ (Progress, Status)│
                    └──────────────────┘
```

Actions have three components:
- **Goal**: Request to start a task
- **Feedback**: Status updates during execution
- **Result**: Final outcome when the task completes

### Real-World Action Example: Humanoid Walking
When a humanoid robot performs a walking action:
1. **Goal**: "Walk to position (x, y, theta)"
2. **Feedback**: "Step 1 of 10 completed", "Balance maintained", "Path adjusted"
3. **Result**: "Successfully reached destination" or "Failed - obstacle detected"

## When to Use Topics vs Services vs Actions

### Use Topics when:
- You need continuous data flow (sensors, state)
- Multiple subscribers need the same information
- Real-time performance is important
- The data doesn't require acknowledgment

### Use Services when:
- You need a direct response to a request
- The operation is relatively quick
- You need to modify state or trigger a specific action
- Request-response pattern is natural for the use case

### Use Actions when:
- The task takes a significant amount of time
- You need feedback during execution
- The task might be preempted or canceled
- You need to track progress toward a goal

**Decision Matrix:**
| Scenario | Communication Type | Example |
|----------|-------------------|---------|
| Sensor data | Topic | Joint states, IMU readings |
| Parameter update | Service | Set robot mode, calibrate sensors |
| Navigation | Action | Go to goal, follow path |
| Control commands | Topic | Joint position commands |
| Emergency stop | Service | Trigger safety stop |
| Manipulation | Action | Pick and place object |

## Real-World Humanoid Control Examples

In humanoid robotics, these communication patterns work together:

### Walking Controller Example
```
[Perception Node] → (Topics: sensor data) → [Walking Controller] → (Topics: joint commands) → [Actuator Nodes]
                                    ↓
                    (Services: start/stop walking) ← [Main Controller]
```

### Manipulation Task Example
```
[Planning Node] → (Action: move arm to position) → [Arm Controller]
                      ↓
            (Feedback: progress updates)
                      ↓
            (Result: success/failure)
```

### Humanoid Balance Control Example
```
[IMU Node] → (Topics: orientation, angular velocity) → [Balance Controller] → (Topics: joint adjustments)
     ↓
[Force/Torque Sensors] → (Topics: contact forces) → [Balance Controller]
     ↓
[Main Controller] ← (Services: balance status, emergency stop) ← [Balance Controller]
```

## Best Practices for Communication Design

### Best Practices:
1. **Choose the right pattern**: Use topics for streaming data, services for quick operations, and actions for long-running tasks
2. **Design clear message types**: Use standard message types when possible, create custom ones when needed
3. **Consider network topology**: Be aware of latency and bandwidth constraints in distributed systems
4. **Handle failures gracefully**: Implement timeout and retry mechanisms
5. **Use appropriate QoS settings**: Match your communication requirements with the right QoS profile
6. **Minimize message size**: Compress or subsample data when appropriate
7. **Use semantic naming**: Use clear, descriptive names for topics, services, and actions
8. **Implement proper error handling**: Handle connection failures and timeouts

### Common Pitfalls:
1. **Overloading Topics**: Don't publish too much data on a single topic
2. **Blocking Operations**: Avoid blocking operations in callback functions
3. **Resource Leaks**: Always clean up subscriptions, publishers, and clients
4. **Inconsistent QoS**: Mismatched QoS profiles can cause communication failures
5. **Poor Error Handling**: Not handling service call timeouts or action failures

## Learning Checkpoints

After reading this chapter, you should be able to:
- [ ] Identify the three main communication patterns in ROS 2
- [ ] Choose the appropriate communication pattern for different use cases
- [ ] Configure QoS settings for different types of data
- [ ] Implement nodes, publishers, subscribers, services, and actions
- [ ] Design communication architectures for humanoid robot systems
- [ ] Recognize common communication design patterns in robotics

## Real-World Applications

### Example: ROS 2 Navigation Stack
The Navigation2 stack uses all three communication patterns:
- **Topics**: `cmd_vel` for velocity commands, `laser_scan` for sensor data
- **Services**: `clear_costmaps`, `load_map` for configuration
- **Actions**: `navigate_to_pose` for navigation goals with feedback

### Example: MoveIt Motion Planning
MoveIt uses ROS 2 communication for:
- **Topics**: Joint states, planning scene updates
- **Services**: Get planning scene, check collisions
- **Actions**: Execute motion plans with progress feedback

## Advanced Communication Patterns

### Parameter Server Integration
ROS 2 includes a parameter server system that allows nodes to dynamically configure their behavior:

```python
import rclpy
from rclpy.node import Node
from rcl_interfaces.msg import ParameterType

class ParameterExampleNode(Node):
    def __init__(self):
        super().__init__('parameter_example')

        # Declare parameters with default values
        self.declare_parameter('robot_name', 'humanoid_robot')
        self.declare_parameter('control_frequency', 50)
        self.declare_parameter('safety_enabled', True)

        # Get parameter values
        self.robot_name = self.get_parameter('robot_name').value
        self.control_freq = self.get_parameter('control_frequency').value

        # Create a parameter callback for dynamic updates
        self.add_on_set_parameters_callback(self.parameter_callback)

    def parameter_callback(self, params):
        for param in params:
            if param.name == 'control_frequency' and param.type == ParameterType.PARAMETER_INTEGER:
                self.control_freq = param.value
                self.get_logger().info(f'Control frequency updated to {self.control_freq}Hz')
        return SetParametersResult(successful=True)

def main(args=None):
    rclpy.init(args=args)
    node = ParameterExampleNode()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()
```

### Lifecycle Nodes for Complex Systems
For humanoid robots with complex startup and shutdown sequences, Lifecycle Nodes provide better state management:

```
Unconfigured → Inactive → Active → Finalized
     ↑                    ↓
     └───── Error State ←─┘
```

Lifecycle nodes are particularly useful for:
- Hardware initialization sequences
- Safety system activation
- Graceful error recovery
- Resource management

### Communication Best Practices for Humanoid Systems

#### Performance Optimization
- **Message Compression**: For high-bandwidth data like images, consider compression:
```python
# Compress image data before publishing
import cv2
import numpy as np

def compress_image(self, image_msg):
    # Convert ROS image to OpenCV format
    cv_image = self.bridge.imgmsg_to_cv2(image_msg, "bgr8")
    # Compress using JPEG
    result, encoded_image = cv2.imencode('.jpg', cv_image, [int(cv2.IMWRITE_JPEG_QUALITY), 85])
    return encoded_image.tobytes()
```

#### Safety-Critical Communication
For safety-critical systems like humanoid robots, implement:
- **Heartbeat mechanisms** to monitor node health
- **Timeout detection** for critical messages
- **Fallback behaviors** when communication fails
- **Redundant communication paths** for critical data

#### Memory Management
- **Message pools** to reduce allocation overhead
- **Proper cleanup** of subscriptions and publishers
- **Appropriate queue sizes** to balance latency and memory usage

### Troubleshooting Common Communication Issues

#### Topic Connection Problems
- Check topic names for typos
- Verify QoS profile compatibility between publisher and subscriber
- Ensure nodes are on the same ROS domain
- Use `ros2 topic list` and `ros2 topic info` for debugging

#### Performance Bottlenecks
- Monitor message rates with `ros2 topic hz`
- Check network bandwidth for distributed systems
- Optimize message sizes and frequency
- Consider message throttling for high-frequency topics

#### Memory Leaks
- Always destroy nodes properly in shutdown sequence
- Use context managers or try/finally blocks
- Monitor memory usage during long-running operations
- Implement proper cleanup callbacks

## Learning Exercises

1. **Multi-Node Communication**: Create a system with 3 nodes: sensor simulator, data processor, and safety monitor that communicate using different patterns.

2. **QoS Experimentation**: Implement the same data stream with different QoS profiles and observe the differences in behavior.

3. **Action Server**: Create an action server that simulates a humanoid walking task with progress feedback.

## Industry Case Study: ROS 2 in Humanoid Robotics

### Example: ATRIAS Bipedal Robot
The ATRIAS robot uses ROS 2 for coordination between:
- **Sensor nodes**: IMU, joint encoders, force sensors
- **Control nodes**: Balance control, trajectory planning
- **Communication patterns**: Topics for sensor data, services for mode switching, actions for complex behaviors

The robot's communication architecture demonstrates the importance of choosing appropriate patterns:
- High-frequency sensor data uses optimized topics with best-effort QoS
- Critical control commands use reliable QoS
- Complex behaviors like walking are implemented as actions with feedback

## Summary

In this chapter, we've explored the core communication primitives of ROS 2: Nodes, Topics, Services, and Actions. We've seen how each serves different purposes in robotic systems, with practical examples in Python using rclpy. We've also examined when to use each communication pattern and looked at real-world examples of how these patterns work in humanoid control systems.

We've covered advanced topics including parameter servers, lifecycle nodes, performance optimization, safety considerations, and troubleshooting techniques. Understanding these communication patterns is essential for designing robust and efficient robotic systems, particularly for humanoid robots where coordination between multiple subsystems is critical.

## Next Steps

In the next chapter, we'll explore how to model humanoid robots using URDF (Unified Robot Description Format) and how these communication primitives connect to robot models. Continue to [Chapter 3: Humanoid Structure with URDF](./humanoid-urdf).

## Previous Chapter

If you need to review the fundamentals, return to [Chapter 1: Introduction to ROS 2](./intro-to-ros2).