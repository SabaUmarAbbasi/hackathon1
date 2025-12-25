---
sidebar_position: 3
---

# Core ROS 2 Communication Primitives

## Introduction to Communication in ROS 2

Communication is the backbone of any robotic system, and ROS 2 provides several communication mechanisms to enable different types of interactions between nodes. Understanding these primitives is crucial for building effective robotic applications, especially for humanoid robots that require coordinated behavior across multiple subsystems.

## Nodes: The Building Blocks of ROS 2

A **Node** is the fundamental unit of computation in ROS 2. It's a process that performs computation and can communicate with other nodes. In humanoid robotics, different nodes might handle:

- Sensor data processing
- Motion planning
- Control algorithms
- Perception systems
- User interfaces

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

## Topics: Publisher-Subscriber Communication

**Topics** implement a publish-subscribe communication pattern where data flows from publishers to subscribers. This is ideal for continuous data streams like sensor readings, robot state, or control commands.

### Publisher-Subscriber Model

The publisher-subscriber model works as follows:
1. Publishers send messages to a topic
2. Subscribers receive messages from a topic
3. The ROS 2 middleware (DDS) handles message routing
4. Multiple publishers and subscribers can exist for the same topic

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

### Quality of Service (QoS) in Topics

ROS 2 allows you to configure how messages are handled using Quality of Service profiles:

- **Reliability**: Reliable (all messages delivered) or Best Effort (messages may be dropped)
- **Durability**: Volatile (only new messages) or Transient Local (includes past messages)
- **History**: Keep All or Keep Last N messages
- **Depth**: Number of messages to keep in history

## Services: Request-Response Communication

**Services** provide a request-response communication pattern, suitable for operations that require a direct response. This is useful for:

- Setting parameters
- Triggering specific actions
- Requesting current state information
- Error handling and recovery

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

## Actions: Goal-Fedback-Result Communication

**Actions** are designed for long-running tasks that provide feedback during execution. They're perfect for:

- Navigation goals
- Manipulation tasks
- Complex motion sequences
- Any task that takes time and needs status updates

Actions have three components:
- **Goal**: Request to start a task
- **Feedback**: Status updates during execution
- **Result**: Final outcome when the task completes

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

## Best Practices for Communication Design

1. **Choose the right pattern**: Use topics for streaming data, services for quick operations, and actions for long-running tasks
2. **Design clear message types**: Use standard message types when possible, create custom ones when needed
3. **Consider network topology**: Be aware of latency and bandwidth constraints in distributed systems
4. **Handle failures gracefully**: Implement timeout and retry mechanisms
5. **Use appropriate QoS settings**: Match your communication requirements with the right QoS profile

## Summary

In this chapter, we've explored the core communication primitives of ROS 2: Nodes, Topics, Services, and Actions. We've seen how each serves different purposes in robotic systems, with practical examples in Python using rclpy. We've also examined when to use each communication pattern and looked at real-world examples of how these patterns work in humanoid control systems.

## Next Steps

In the next chapter, we'll explore how to model humanoid robots using URDF (Unified Robot Description Format) and how these communication primitives connect to robot models. Continue to [Chapter 3: Humanoid Structure with URDF](../module1/humanoid-urdf).

## Previous Chapter

If you need to review the fundamentals, return to [Chapter 1: Introduction to ROS 2](../module1/intro-to-ros2).