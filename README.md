# 🌊 RIPPLE — Context Impact Intelligence

<p align="center">
  <strong>See the signals. Understand the impact. Take action.</strong>
</p>

<p align="center">
  A Jira-integrated application that transforms issue context into actionable risk signals.
</p>

<p align="center">
  Built with Atlassian Forge | Jira Cloud | React | JavaScript
</p>

---

## Overview

RIPPLE is a context intelligence application built on Atlassian Forge and integrated directly into Jira Cloud.

Software teams manage multiple issues, priorities, responsibilities, and deadlines. Important warning signs can sometimes get overlooked within individual tasks.

RIPPLE aims to make these indicators more visible by evaluating available Jira issue information and presenting potential risks with recommended actions.

Through its dedicated **Signal Lab** interface, RIPPLE helps teams identify:

- High-priority issues.
- Missing issue ownership.
- Unresolved work.
- Potential areas requiring attention.

The objective is to make Jira issue information easier to interpret and act upon.

---

## The Problem

Jira provides teams with powerful issue tracking capabilities, but identifying important warning signs across individual issue fields can require additional manual attention.

Some common situations include:

- High-priority issues that need attention.
- Issues without assigned owners.
- Tasks that remain unresolved.
- Important issue details scattered across different fields.

These situations can make it harder for teams to recognize what needs attention first.

## Our Solution

RIPPLE introduces an issue-level intelligence layer within Jira.

It retrieves available issue information, evaluates selected fields using heuristic rules, and displays detected signals alongside suggested actions.

Rather than simply presenting issue details, RIPPLE organizes relevant indicators into a focused visual interface.

---

## Features

| Feature | Description |
|---|---|
| Priority Detection | Identifies High and Highest priority issues. |
| Ownership Detection | Highlights issues without an assignee. |
| Resolution Detection | Identifies unresolved issues. |
| Risk Signals | Organizes detected indicators into a clear interface. |
| Recommended Actions | Displays suggested next steps based on detected signals. |
| Jira Integration | Makes insights accessible directly inside Jira. |
| Signal Lab | Provides a dedicated dark-themed analysis interface. |

---

## The Signal Lab

The Signal Lab is the central interface of RIPPLE.

It brings issue context, detected signals, and recommended actions together in one place.

Its visual design uses a dark interface with distinctive accent colors and clearly separated information sections.

The interface is designed to make important issue indicators easy to recognize.

---

## Application Workflow

```mermaid
flowchart TD
    A([Start]) --> B[Open Jira Project]
    B --> C[Select Jira Issue]
    C --> D[Open RIPPLE Issue Panel]
    D --> E[Retrieve Issue Information]
    E --> F[Evaluate Available Fields]
    F --> G{Analyze Issue Context}
    G --> H[Check Priority]
    G --> I[Check Assignee]
    G --> J[Check Resolution]
    H --> K[Identify Signals]
    I --> K
    J --> K
    K --> L[Prepare Recommended Actions]
    L --> M[Display in Signal Lab]
    M --> N([User Reviews Insights])
```

### How it works

1. A user opens a Jira issue.
2. RIPPLE retrieves the available issue information.
3. Relevant issue fields are evaluated.
4. Heuristic rules identify potential risk indicators.
5. Suggested actions are prepared based on detected signals.
6. The Signal Lab displays the results inside Jira.

---

## Technical Architecture

```mermaid
flowchart TB
    subgraph JIRA["ATLASSIAN JIRA CLOUD"]
        A[Jira Project]
        B[Jira Issue]
        C[RIPPLE Issue Panel]
    end

    subgraph RIPPLE["RIPPLE APPLICATION"]
        D[React Custom UI]
        E[Forge Resolver]
        F[Issue Analysis Logic]
        G[Signal Lab Interface]
    end

    A --> B
    B --> C
    C --> D
    D --> E
    E <--> B
    E --> F
    F --> G
    G --> D
```

### Architecture components

- **Atlassian Forge:** Application hosting and Jira integration.
- **Jira Cloud:** Provides the issue management environment.
- **Jira REST API:** Supplies issue information.
- **Forge Resolver:** Handles communication between the frontend and backend.
- **React Custom UI:** Renders the application interface.
- **JavaScript:** Implements application logic and signal evaluation.
- **HTML and CSS:** Provide interface structure and styling.

---

## Example Use Case

Consider a Jira issue named **Payment API Failure**.

| Property | Example |
|---|---|
| Issue Type | Bug |
| Priority | Highest |
| Assignee | Unassigned |
| Resolution | Unresolved |

RIPPLE evaluates the available fields and identifies three indicators:

1. High-priority issue.
2. Missing ownership.
3. Unresolved work.

The Signal Lab displays these signals with recommended actions, helping the team understand which aspects need attention.

---

## Technology Stack

| Technology | Usage |
|---|---|
| Atlassian Forge | Application platform |
| Jira Cloud | Integration environment |
| Jira REST API | Issue information retrieval |
| React | Frontend development |
| JavaScript | Application logic |
| HTML | Interface structure |
| CSS | Interface styling |
| Forge Resolver | Frontend and backend communication |

---

## Getting Started

### Prerequisites

Before setting up RIPPLE, make sure you have:

- Node.js and npm installed.
- Atlassian account with access to a Jira Cloud site.
- Atlassian Forge CLI installed and configured.
- Access to the RIPPLE source repository.

Official resources:

- [Set up Atlassian Forge](https://developer.atlassian.com/platform/forge/set-up-forge/)
- [Forge Documentation](https://developer.atlassian.com/platform/forge/)
- [Forge CLI Reference](https://developer.atlassian.com/platform/forge/cli-reference/)

### 1. Clone the repository

```bash
git clone https://github.com/pennidhiramch-boop/RIPPLE-Context-Impact-Intelligence.git
```

Navigate into the project:

```bash
cd RIPPLE-Context-Impact-Intelligence
```

### 2. Install root dependencies

```bash
npm install
```

### 3. Install frontend dependencies

Navigate to the Custom UI directory:

```bash
cd static/hello-world
```

Install dependencies:

```bash
npm install
```

### 4. Build the frontend

While inside `static/hello-world`, run:

```bash
npm run build
```

This generates the production frontend assets.

Return to the project root:

```bash
cd ../..
```

### 5. Deploy the Forge application

From the project root, run:

```bash
forge deploy
```

### 6. Install the application

To install RIPPLE on a Jira Cloud site, run:

```bash
forge install
```

Follow the CLI prompts to select the appropriate Jira site and product.

**Note:** An existing installation normally receives updated deployed app code without requiring another installation. Use `forge install` when installing the app on a new site.

---

## Testing Guide

After installation:

1. Open your Jira Software project.
2. Navigate to an issue.
3. Locate the RIPPLE issue panel.
4. Open the panel.
5. Review the detected signals and recommended actions.

### Recommended test scenario

Use an issue with:

- Priority: High or Highest.
- Assignee: Unassigned.
- Resolution: Unresolved.

Check whether RIPPLE displays the corresponding indicators.

---

## Repository Structure

```text
RIPPLE-Context-Impact-Intelligence/
│
├── manifest.yml
├── package.json
├── package-lock.json
│
├── src/
│   └── Forge backend and resolver source
│
├── static/
│   └── hello-world/
│       ├── src/
│       │   ├── App.js
│       │   ├── App.css
│       │   └── index.js
│       │
│       ├── build/
│       ├── package.json
│       └── package-lock.json
│
└── README.md
```

---

## Current Implementation Scope

The current RIPPLE implementation focuses on issue-level context analysis.

Implemented capabilities include:

- Jira issue panel integration.
- Retrieval of available Jira issue information.
- High-priority detection.
- Unassigned issue detection.
- Unresolved issue detection.
- Heuristic recommendations.
- Custom Signal Lab interface.
- Forge deployment and installation.

The current version uses heuristic indicators based on available issue fields. It does not yet establish confirmed cross-project dependencies or perform predictive impact modelling.

---

## Future Roadmap

Potential improvements include:

- Cross-issue relationship analysis.
- Project-level context intelligence.
- Additional risk indicators.
- More advanced prioritization.
- Context-aware recommendations.
- Expanded project-level visualizations.

---

## Challenges and Learning

Building RIPPLE provided practical experience with Atlassian Forge and Jira integration.

Some of the main development challenges included:

- Understanding Forge app configuration.
- Configuring Jira issue panel modules.
- Connecting React Custom UI with backend functionality.
- Retrieving Jira issue information.
- Resolving manifest validation and linting errors.
- Deploying and testing the application.

The development process helped us understand how custom applications can extend existing Atlassian workflows.

---

## Project Resources

- **Source Code:** [GitHub Repository](https://github.com/pennidhiramch-boop/RIPPLE-Context-Impact-Intelligence)
- **Atlassian Developer Console:** [Open Console](https://developer.atlassian.com/console/)
- **Forge Documentation:** [Official Documentation](https://developer.atlassian.com/platform/forge/)
- **Jira REST API:** [API Documentation](https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/)

---

## Hackathon

Developed for:

**Atlassian Codegeist 2026**

*Build with Context. Ship with Confidence.*

---

<p align="center">
  <strong>RIPPLE</strong>
  <br/>
  See the signals. Understand the impact. Take action.
</p>
