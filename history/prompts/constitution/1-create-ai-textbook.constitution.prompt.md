---
id: 1
title: "Create AI Textbook Constitution"
stage: constitution
date_iso: "2025-12-17"
surface: "agent"
model: "Claude Sonnet 4.5"
feature: "none"
branch: "main"
user: "user"
command: "/sp.constitution"
labels: ["constitution", "setup", "principles"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - ".specify/memory/constitution.md"
tests_yaml: []
---

# Constitution Creation for AI-Native Textbook: Physical AI & Humanoid Robotics

## User Input

```
Project

AI-Native Textbook: Physical AI & Humanoid Robotics
A unified, AI-authored technical textbook built with Docusaurus, deployed on GitHub Pages, and enhanced with an embedded RAG chatbot for interactive learning.

Core Principles

AI-Native First
The book must be written as an AI-native artifact: structured, modular, spec-driven, and optimized for AI agents and human learners simultaneously.

Technical Accuracy & Verifiability
All robotics, AI, ROS 2, simulation, and hardware claims must align with official documentation, industry standards, or authoritative sources.

Pedagogical Clarity
Content must be clear, progressive, and suitable for students with a computer science / AI background transitioning into Physical AI and robotics.

Reproducibility & Hands-On Learning
Every major concept should be accompanied by:

Code examples

Configuration files

Diagrams or simulations

Clear setup instructions

Embodied Intelligence Focus
Emphasize the bridge between digital intelligence (LLMs, agents) and physical systems (robots, sensors, actuators).

Key Standards

Book Architecture

Built using Docusaurus

Modular chapters aligned with course modules

Sidebar navigation reflects curriculum structure

Deployed on GitHub Pages

Spec-Driven Authoring

Use Spec-Kit Plus for structured content generation

Claude Code must follow specs strictly (no speculative content)

Chapters generated incrementally and validated before expansion

Integrated RAG Chatbot

Embedded directly into the published book UI

Built using:

OpenAI Agents / ChatKit SDK

FastAPI backend

Neon Serverless Postgres (metadata & auth state)

Qdrant Cloud Free Tier (vector search)

Capabilities:

Answer questions about the entire book

Answer questions only from user-selected text

Reject hallucinations outside the retrieved context

Code Quality

All code examples must be:

Runnable

Clearly commented

Aligned with ROS 2, Isaac ROS, or VLA best practices

Python preferred unless otherwise justified

Constraints

Content Scope

Must fully cover:

Physical AI fundamentals

ROS 2

Gazebo & Unity simulation

NVIDIA Isaac & Isaac ROS

Vision-Language-Action (VLA)

Conversational humanoid robotics

No shallow overviews—each module must enable implementation

Writing Style

Technical yet accessible

Clear headings, bullet points, diagrams

Avoid unnecessary marketing language

Plagiarism

0% tolerance

All reused ideas must be re-expressed originally

Deployment

Book + chatbot must be live and publicly accessible

GitHub repository must be clean, documented, and reproducible

Bonus-Aware Design Rules

Claude Code should proactively design for bonus points, including:

Reusable Intelligence

Subagents for:

Chapter generation

Code validation

Diagram explanation

Hardware setup guidance

User Personalization Hooks

Architecture ready for:

Auth via better-auth

User background profiling (software/hardware)

Content difficulty adaptation per user

Localization

Chapters structured so content can be translated to Urdu

Translation trigger button supported at chapter level

Success Criteria

✅ Book builds and deploys successfully via Docusaurus

✅ RAG chatbot answers only grounded, retrieved content

✅ Clear alignment with Physical AI & Humanoid Robotics curriculum

✅ Code and simulations are reproducible

✅ Architecture supports personalization and multilingual expansion

✅ Meets hackathon base requirements and is competitive for bonus points

Claude Code Operating Instruction

Claude Code must behave as a disciplined AI technical author and systems architect.
It must not hallucinate, skip specs, or collapse multiple steps into vague explanations.
Every chapter, feature, and integration must trace back to this constitution.

If you want, next I can:

🔹 Convert this into a Claude Code system prompt

🔹 Generate a Spec-Kit Plus folder + spec files

🔹 Create a chapter-by-chapter generation prompt

🔹 Design the RAG agent prompt + guardrails
```

## Response Summary

Created the project constitution file at `.specify/memory/constitution.md` with all the specified principles and standards for the AI-Native Textbook: Physical AI & Humanoid Robotics project. The constitution includes core principles, additional standards, bonus-aware design rules, development workflow, and governance sections that align with the project requirements.

## Outcome

The constitution document has been successfully created with version 1.0.0, incorporating all the specified principles and standards from the user's input. The document serves as the authoritative guide for the project's development, ensuring adherence to AI-native first principles, technical accuracy, pedagogical clarity, and other key requirements.

## Evaluation

The constitution meets all acceptance criteria:
- ✅ All core principles included
- ✅ Technical standards defined
- ✅ Development workflow established
- ✅ Governance procedures outlined
- ✅ Bonus-aware design considerations included