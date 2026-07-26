# Globalco AI Refund Assistant

An AI-powered refund support assistant built with **Next.js** and **Groq Llama 3.3 70B**. The assistant answers customer refund queries by checking order information and the company's refund policy.

## Live Demo

https://globalco-ai-refund.vercel.app/

---

## Features

- AI-powered refund assistant using Groq LLM
- Order lookup using JSON data
- Refund approval and rejection based on policy
- Friendly conversational chat interface
- Auto scrolling chat
- Loading state while AI responds
- Responsive UI
- GitHub Actions CI
- Deployed on Vercel

---

## Tech Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Groq SDK
- GitHub Actions
- Vercel

---

## Project Structure

```
app/
 ├── api/
 │    └── chat/
 │         └── route.ts

components/
 ├── ChatBox.tsx
 └── Message.tsx

data/
 ├── orders.json
 └── refund-policy.md

lib/
 ├── ai.ts
 └── refund.ts
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/AnkitBhagat707/globalco-ai-refund.git
```

Go into the project

```bash
cd globalco-ai-refund
```

Install dependencies

```bash
npm install
```

Create an environment file

```
.env.local
```

Add your Groq API Key

```env
GROQ_API_KEY=your_api_key_here
```

Run the development server

```bash
npm run dev
```

---

## Example Questions

```text
Can I refund ORD-1001?

Can I refund ORD-1008?

Can I refund ORD-1010?

Can I refund ORD-9999?
```

---

## Sample Responses

### Refund Approved

- Refund Approved
- Order Details
- Product Details
- Refund Reason

### Refund Rejected

- Refund Rejected
- Expired Refund Window
- Reason for Rejection

### Order Not Found

- Order Not Found
- User-friendly guidance

---

## Continuous Integration

GitHub Actions automatically

- Install dependencies
- Build project
- Verify successful compilation

---

## Deployment

The application is deployed on **Vercel**.

Live URL:

https://globalco-ai-refund.vercel.app/

---

## Future Improvements

- LangGraph Agent Workflow
- Customer Authentication
- Database Integration
- Order History
- Voice Support
- Admin Dashboard
- Conversation Memory

---

## Author

**Ankit Bhagat**

GitHub:
https://github.com/AnkitBhagat707
