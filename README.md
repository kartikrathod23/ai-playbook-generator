# AI Operations Playbook Generator

A simple AI-powered tool that converts operational problems into structured execution playbooks.

## Features

* Generate operational playbooks using AI
* Team responsibility assignment
* SOP generation
* Workflow design
* Escalation matrix generation
* KPI recommendations
* PDF export
* DOCX export

## Tech Stack

Frontend:

* Next.js
* TypeScript
* Tailwind CSS

Backend:

* Node.js
* Express
* TypeScript

AI:

* Groq API
* Llama 3.3 70B

## Local Setup

Frontend

```bash
npm install
npm run dev
```

Backend

```bash
npm install
npm run dev
```

Create a `.env` file inside backend:

```env
GROQ_API_KEY=your_key_here
```

## Use Case

Provide:

* Problem statement
* Goals
* Constraints
* Timeline
* Team information

The AI generates a structured operational playbook that can be exported as PDF or DOCX.