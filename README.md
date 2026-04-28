
<p align="center">
  <a href="https://thrubit.io"><img src="https://thrubit.io/wp-content/uploads/thrubit-logo-dark.svg" alt="Thrubit Logo" width="220" /></a>
</p>

<h1>Biotechnology Clinical Trial Data Workflow</h1>

A complete example of a clinical trial data processing workflow built with AWS Step Functions and Lambda, designed for local development and debugging with **Thrubit**.

## Project Overview
This project demonstrates how to orchestrate a multi-step biotech process including:
- Sample validation
- Participant eligibility verification
- Biomarker analysis
- Adverse event detection
- Clinical report generation
- Investigator notification

It provides everything needed to run the workflow locally or deploy it via SAM.

## Included Components
- **Lambda Functions** — Node.js handlers for each workflow step  
- **Event Payloads** — JSON files for testing functions individually  
- **State Machine Definitions** — Full ASL models of the clinical trial flows  
- **template.yaml** — SAM template defining all resources  
- **README.md** — Project outline and usage instructions  

## Directory Structure
```
statemachines/  # State Machines
lambdas/        # Lambda handlers
events/         # Sample event payloads
template.yaml   # SAM template
```

## State Machines

### ClinicalTrialPipeline
The primary end-to-end pipeline. Validates a biological sample, confirms participant eligibility, runs biomarker analysis, screens for adverse events, generates a clinical report, and notifies the principal investigator on success.

### BulkSampleProcessing
Processes a batch of biological samples concurrently using a **Map** state (max concurrency 3). Each sample is independently validated, eligibility-checked, and biomarker-analyzed in parallel branches before being accepted or rejected.

### AdverseEventReporting
Handles detection and escalation of adverse events. Validates the sample, enforces a brief **Wait** to allow upstream systems to settle, then runs concurrent safety and eligibility checks via a **Parallel** state before notifying investigators or triggering a critical alert.

### ExpressEligibilityCheck
A low-latency **Express** workflow for rapid participant eligibility screening. Immediately checks eligibility, runs a preliminary biomarker scan if cleared, then applies a brief **Wait** before completing with a Succeed or Fail terminal.

## Lambda Functions

| Function | Description |
|---|---|
| `validate-sample` | Validates required fields on an incoming biological sample |
| `check-participant-eligibility` | Checks whether the participant meets trial inclusion/exclusion criteria |
| `analyze-biomarkers` | Runs biomarker panel analysis and flags anomalies |
| `detect-adverse-event` | Evaluates sample and participant data for adverse event signals |
| `generate-report` | Compiles analysis results into a structured clinical report |
| `notify-investigator` | Sends notification to the principal investigator |
| `reject-sample` | Records and returns a structured rejection for invalid or ineligible samples |

## Getting Started

Open this project folder in **Thrubit**, select a state machine, choose an event payload, and run it locally without any AWS deployment.


---

<a href="https://thrubit.io"><img src="https://img.shields.io/badge/Built%20for-Thrubit-35c2f8?style=for-the-badge"></a>
<img src="https://img.shields.io/badge/AWS-Lambda-F38B00?style=for-the-badge">
<img src="https://img.shields.io/badge/AWS-Step%20Functions-DD3446?style=for-the-badge">