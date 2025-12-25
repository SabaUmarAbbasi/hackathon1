<!--
Sync Impact Report:
- Version change: 1.0.0 → 1.0.0 (initial creation)
- Added sections: AI-Native First, Technical Accuracy & Verifiability, Pedagogical Clarity, Reproducibility & Hands-On Learning, Embodied Intelligence Focus, Book Architecture, Spec-Driven Authoring, Integrated RAG Chatbot, Code Quality, Content Scope, Writing Style, Plagiarism, Deployment, Bonus-Aware Design Rules
- Removed sections: None (new constitution)
- Templates requiring updates: ✅ Updated
- Follow-up TODOs: None
-->
# AI-Native Textbook: Physical AI & Humanoid Robotics Constitution

## Core Principles

### AI-Native First
The book must be written as an AI-native artifact: structured, modular, spec-driven, and optimized for AI agents and human learners simultaneously.

### Technical Accuracy & Verifiability
All robotics, AI, ROS 2, simulation, and hardware claims must align with official documentation, industry standards, or authoritative sources.

### Pedagogical Clarity
Content must be clear, progressive, and suitable for students with a computer science / AI background transitioning into Physical AI and robotics.

### Reproducibility & Hands-On Learning
Every major concept should be accompanied by code examples, configuration files, diagrams or simulations, and clear setup instructions.

### Embodied Intelligence Focus
Emphasize the bridge between digital intelligence (LLMs, agents) and physical systems (robots, sensors, actuators).

### Spec-Driven Authoring Discipline
Use Spec-Kit Plus for structured content generation. Claude Code must follow specs strictly (no speculative content). Chapters generated incrementally and validated before expansion.

## Additional Standards

### Book Architecture
- Built using Docusaurus
- Modular chapters aligned with course modules
- Sidebar navigation reflects curriculum structure
- Deployed on GitHub Pages

### Integrated RAG Chatbot
- Embedded directly into the published book UI
- Built using OpenAI Agents / ChatKit SDK, FastAPI backend, Neon Serverless Postgres (metadata & auth state), Qdrant Cloud Free Tier (vector search)
- Capabilities: Answer questions about the entire book, answer questions only from user-selected text, reject hallucinations outside the retrieved context

### Code Quality
All code examples must be runnable, clearly commented, and aligned with ROS 2, Isaac ROS, or VLA best practices. Python preferred unless otherwise justified.

### Content Scope
Must fully cover: Physical AI fundamentals, ROS 2, Gazebo & Unity simulation, NVIDIA Isaac & Isaac ROS, Vision-Language-Action (VLA), Conversational humanoid robotics. No shallow overviews—each module must enable implementation.

### Writing Style
Technical yet accessible, with clear headings, bullet points, diagrams, and avoid unnecessary marketing language.

### Plagiarism Policy
0% tolerance. All reused ideas must be re-expressed originally.

### Deployment Requirements
Book + chatbot must be live and publicly accessible. GitHub repository must be clean, documented, and reproducible.

## Bonus-Aware Design Rules

Claude Code should proactively design for bonus points, including:

### Reusable Intelligence
Subagents for: Chapter generation, Code validation, Diagram explanation, Hardware setup guidance

### User Personalization Hooks
Architecture ready for: Auth via better-auth, User background profiling (software/hardware), Content difficulty adaptation per user

### Localization
Chapters structured so content can be translated to Urdu. Translation trigger button supported at chapter level.

## Development Workflow

### Human as Tool Strategy
Clarify and plan first - keep business understanding separate from technical plan and carefully architect and implement. Do not invent APIs, data, or contracts; ask targeted clarifiers if missing. Never hardcode secrets or tokens; use .env and docs. Prefer the smallest viable diff; do not refactor unrelated code. Cite existing code with code references (start:end:path); propose new code in fenced blocks. Keep reasoning private; output only decisions, artifacts, and justifications.

### Implementation Process
1. Confirm surface and success criteria (one sentence).
2. List constraints, invariants, non-goals.
3. Produce the artifact with acceptance checks inlined (checkboxes or tests where applicable).
4. Add follow-ups and risks (max 3 bullets).
5. Create PHR in appropriate subdirectory under `history/prompts/` (constitution, feature-name, or general).
6. If plan/tasks identified decisions that meet significance, surface ADR suggestion text as described above.

## Governance

This constitution governs all development activities for the AI-Native Textbook: Physical AI & Humanoid Robotics project. All contributors must adhere to these principles and standards. Changes to this constitution require explicit approval and must be documented with a clear rationale. The constitution serves as the authoritative source for project principles and development guidelines.

**Version**: 1.0.0 | **Ratified**: 2025-12-17 | **Last Amended**: 2025-12-17
