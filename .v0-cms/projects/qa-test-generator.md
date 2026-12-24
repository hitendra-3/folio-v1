---
title: AI-Powered QA Generator
kind: QA Automation Platform
year: '2025'
summary: A FastAPI backend that parses versioned Markdown manuals into tree structures, generates structured QA test cases with Gemini, and tracks staleness via content hashes.
role: Backend & Systems Engineer
stack:
  - FastAPI
  - SQLite
  - MongoDB Atlas
  - Gemini 2.5 Flash
  - Pydantic
image: /projects/qa-generator.png
githubUrl: https://github.com/hitendra-3/TRI9T
status: published
order: 3
---

## Phase 1: Markdown Parsing

The AI-Powered QA Generator ingests manual updates line-by-line. A stack-based parser builds a hierarchical parent-child tree from markdown headers, storing structure inside SQLite.

## Phase 2: AI Test Generation

Using Google Gemini 2.5 Flash, the system acts as a QA Engineer to generate structured test cases (Title, Preconditions, Steps, Expected Results, Priority). Generated outputs are stored in MongoDB Atlas.

## Phase 3: Staleness Detection

Revision changes are detected using SHA-256 content hashes. During retrieval, we compare SQLite node hashes with MongoDB records to automatically tag test cases as Fresh or Stale.
