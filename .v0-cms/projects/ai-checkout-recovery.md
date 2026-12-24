---
title: AI Checkout Recovery Agent
kind: Agentic Commerce & AI
year: '2026'
summary: A proactive, minimal-intervention AI agent designed to rescue abandoned e-commerce carts by detecting user friction at the exact moment of checkout using Google Gemini 2.5 Flash.
role: Frontend & Integration Lead
stack:
  - React 18
  - Vite
  - Node.js
  - Express
  - Google Gemini 2.5 Flash
  - Tailwind CSS
image: /projects/checkout-agent.png
githubUrl: https://github.com/hitendra-3/AI-Checkout-Recovery-Agent
status: published
order: 5
---

## Phase 1: Real-Time Friction Monitoring

Abandoned carts exceed 70% in modern e-commerce due to static discounts and reactive email triggers. The agent monitors user intent in real-time, detecting price hesitation, shipping thresholds (e.g., ≤ ₹300 gap to free shipping), and idle states (>20s inactivity).

## Phase 2: Decision Matrix & Context Aggregator

The Node.js Express backend aggregates cart state, user browsing history, and active promotional policies into a structured payload for Google Gemini 2.5 Flash. The model evaluates strategy dynamically: offering targeted add-ons, clarifying return policies, or reinforcing product value.

## Phase 3: Robust Parsing & Voice Input

Includes a custom JSON Salvage Parser to rescue truncated AI responses and ensure 100% system stability. Integrated Web Speech API enables hands-free voice query dictation directly on the checkout canvas.
