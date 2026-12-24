---
title: MediBot
kind: Medical RAG Architecture
year: '2026'
summary: A domain-specific Medical RAG system that extends the standard RAG pipeline with document filtering, privacy protection, multi-stage retrieval, and hallucination prevention.
role: Architect & Lead Developer
stack:
  - Python
  - FastAPI
  - Pinecone
  - Hugging Face
  - Gemini API
image: /projects/medibot.png
githubUrl: https://github.com/hitendra-3/medicalAssistant
status: published
order: 1
---

## Phase 1: Ingestion Pipeline

MediBot is a domain-specific Medical RAG system. It allows users to upload medical PDFs and query clinical content in natural language.

The Ingestion Pipeline runs once when a document is uploaded. It filters non-medical uploads using zero-shot classification, scrubs PII, segments text into overlapping chunks, and stores dense vector embeddings inside Pinecone.

## Phase 2: Inference Pipeline

The Inference Pipeline triggers every time a question is asked. Instead of querying the LLM directly, we find relevant document data first.

The system transforms user queries, performs a hybrid dense-sparse search, and reranks retrieval results using a Cross-Encoder. The LLM (Gemini) generates responses backed strictly by this retrieved context to prevent hallucination.
