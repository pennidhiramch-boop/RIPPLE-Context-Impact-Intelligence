# 🌊 RIPPLE — Context Impact Intelligence

**See the signals. Understand the impact. Take action.**

RIPPLE is a Jira-integrated application designed to help software teams identify potential issue-level risks through contextual signals and recommended actions.

It analyzes available Jira issue information to highlight concerns such as high-priority issues, missing ownership, and unresolved work.

---

## Overview

Software teams manage multiple tasks, priorities, and responsibilities through project management platforms like Jira. However, important warning signs can sometimes get overlooked among everyday issues.

A high-priority issue without an assigned owner or work that remains unresolved may require additional attention.

RIPPLE aims to make these indicators easier to identify by transforming available Jira issue information into clear signals and actionable recommendations.

Its central interface, **The Signal Lab**, brings issue context, detected signals, and suggested actions together directly inside Jira.

## The Problem

Teams often face challenges such as:

- High-priority issues that require attention.
- Tasks without assigned owners.
- Issues that remain unresolved.
- Important information scattered across issue fields.
- Difficulty identifying which issues need attention first.

## Our Solution

RIPPLE introduces an issue-level intelligence layer within Jira.

It retrieves available issue information, evaluates relevant fields using heuristic rules, and presents potential warning signs alongside recommended actions.

Instead of manually checking individual issue fields, users can review the information through one focused interface.

---

## Key Features

### 1. Priority Intelligence
Identifies high-priority issues that may require immediate attention.

### 2. Ownership Intelligence
Detects issues that do not have an assigned user and highlights potential ownership gaps.

### 3. Resolution Intelligence
Identifies unresolved issues that may need further review.

### 4. Action Recommendations
Provides suggested next steps based on the detected indicators.

### 5. Jira Integration
Works directly inside Jira through a dedicated issue panel.

### 6. Signal Lab Interface
Presents issue context, detected signals, and recommendations through a distinctive dark-themed interface.

---

## Application Workflow

RIPPLE follows a simple process to convert Jira issue information into useful signals.

```mermaid
flowchart TD
    A[Open Jira Project] --> B[Select an Issue]
    B --> C[Open RIPPLE Issue Panel]
    C --> D[Retrieve Issue Information]
    D --> E[Evaluate Available Fields]
    E --> F[Check Priority]
    E --> G[Check Assignee]
    E --> H[Check Resolution]
    F --> I[Identify Potential Risk Signals]
    G --> I
    H --> I
    I --> J[Generate Recommendations]
    J --> K[Display Results in Signal Lab]
    K --> L[User Reviews Insights]
```

### Workflow Explanation

1. **Issue Selection:** The user opens an issue in Jira.
2. **Context Retrieval:** RIPPLE retrieves the available issue information.
3. **Field Evaluation:** Relevant issue fields are processed.
4. **Signal Detection:** Priority, assignment, and resolution are evaluated.
5. **Recommendation Generation:** Suggested actions are produced based on detected indicators.
6. **Insight Display:** Results are presented in the Signal Lab interface.

---

## Technical Architecture

RIPPLE is developed using Atlassian Forge with a React Custom UI frontend.

The Forge resolver connects the frontend with Jira functionality and retrieves issue information through the Jira REST API. The application then evaluates the available fields and presents the results.

```mermaid
flowchart TB
    subgraph ATL["ATLASSIAN CLOUD"]
        A[Jira Cloud]
        B[Jira Issue Panel]
    end

    subgraph RIPPLE["RIPPLE APPLICATION"]
        C[React Custom UI]
        D[Forge Resolver]
        E[Issue Analysis Logic]
        F[Risk Signal Detection]
        G[Recommended Actions]
        H[Signal Lab Interface]
    end

    A --> B
    B --> C
    C --> D
    D <--> A
    D --> E
    E --> F
    F --> G
    G --> H
    H --> C
```

### Architecture Components

| Component | Responsibility |
|---|---|
| Jira Cloud | Provides the issue management environment |
| Atlassian Forge | Hosts and integrates the application |
| Jira Issue Panel | Provides the entry point inside Jira |
| React Custom UI | Renders the frontend |
| Forge Resolver | Handles communication with Jira functionality |
| Jira REST API | Provides issue information |
| JavaScript | Handles application logic and signal evaluation |
| CSS | Controls the visual presentation |

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Atlassian Forge | Application platform and Jira integration |
| Jira Cloud | Issue management environment |
| Jira REST API | Issue information retrieval |
| React | Frontend development |
| JavaScript | Application logic |
| HTML | Interface structure |
| CSS | Interface styling |
| Node.js and npm | Development and dependency management |

---

## Example Use Case

Consider a Jira issue named **Payment API Failure**.

| Property | Example |
|---|---|
| Issue Type | Bug |
| Priority | Highest |
| Assignee | Unassigned |
| Status | Unresolved |

When RIPPLE evaluates this issue, it identifies:

1. A high-priority indicator.
2. An ownership gap.
3. An unresolved-work indicator.

The Signal Lab presents these signals with recommended actions, helping the team understand what may need attention.

---

## Installation and Setup

RIPPLE is designed for Jira Cloud.

### Prerequisites

- Node.js and npm.
- An Atlassian account.
- Atlassian Forge CLI.
- Access to a Jira Cloud site.

### Clone the Repository

```bash
git clone https://github.com/pennidhiramch-boop/RIPPLE-Context-Impact-Intelligence.git
cd RIPPLE-Context-Impact-Intelligence
```

### Install Dependencies

```bash
npm install
cd static/hello-world
npm install
```

### Build the Frontend

```bash
npm run build
```

### Deploy the Forge Application

Return to the project root:

```bash
cd ../..
forge deploy
forge install
```

Complete the installation on your Jira Cloud site.

---

## Testing

After installation:

1. Open a Jira Software project.
2. Select any Jira issue.
3. Locate the RIPPLE issue panel.
4. Open the panel to view the analysis.
5. Review the detected signals and recommended actions.

For a more complete demonstration, use an issue with:

- High or Highest priority.
- No assigned user.
- An unresolved status.

Verify that the application loads the issue information and displays the corresponding signals.

---

## Project Structure

```text
RIPPLE-Context-Impact-Intelligence/
│
├── manifest.yml
├── package.json
├── package-lock.json
│
├── src/
│   └── Forge application source
│
├── static/
│   └── hello-world/
│       ├── src/
│       │   ├── App.js
│       │   ├── App.css
│       │   └── index.js
│       │
│       └── build/
│
└── README.md
```

---

## Current Implementation

The current version of RIPPLE focuses on issue-level context evaluation.

Implemented functionality includes:

- Jira issue panel integration.
- Dynamic issue information retrieval.
- High-priority issue detection.
- Unassigned issue detection.
- Unresolved issue detection.
- Heuristic risk indicators.
- Recommended actions.
- Custom Signal Lab interface.
- Forge deployment and Jira installation.

**Current scope:** The implemented signals are heuristic indicators based on available Jira issue fields. RIPPLE does not yet perform confirmed cross-project dependency analysis or advanced predictive impact modelling.

---

## Future Scope

RIPPLE can be extended with more advanced project intelligence capabilities.

Potential improvements include:

- **Cross-Issue Analysis:** Identify relationships between multiple Jira issues.
- **Project-Level Intelligence:** Expand analysis beyond individual issues.
- **Advanced Risk Detection:** Introduce additional contextual indicators.
- **Impact Prioritization:** Help teams organize issues by potential importance.
- **Smarter Recommendations:** Provide more context-sensitive suggested actions.
- **Expanded Dashboards:** Present broader project-level insights.

---

## Challenges and Learning

Building RIPPLE involved learning the Atlassian Forge development ecosystem and integrating a custom application into Jira.

Key challenges included:

- Understanding Forge configuration and manifest requirements.
- Creating a Jira issue panel.
- Connecting the React frontend with Forge backend functionality.
- Retrieving issue information through Jira.
- Resolving configuration and linting errors.
- Deploying and testing the application inside Jira Cloud.

This project provided practical experience in building applications that integrate with existing software development workflows.

---

## Project Links

- **GitHub Repository:** [RIPPLE — Context Impact Intelligence](https://github.com/pennidhiramch-boop/RIPPLE-Context-Impact-Intelligence)
- **Atlassian Forge:** [Developer Documentation](https://developer.atlassian.com/platform/forge/)
- **Jira REST API:** [API Documentation](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/)

---

## Project Information

**Project:** RIPPLE — Context Impact Intelligence

**Platform:** Atlassian Forge

**Integration:** Jira Cloud

**Hackathon:** Codegeist 2026

---

**RIPPLE**

*See the signals. Understand the impact. Take action.*
