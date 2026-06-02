# 🚀 Nexus Insights

**AI-Powered Founder Intelligence Platform**

Nexus Insights helps founders validate startup ideas, discover competitors, identify market opportunities, generate strategic recommendations, and build actionable execution plans — all from a single startup description.

---

## 🌟 Overview

Starting a startup often requires weeks of market research, competitor analysis, customer discovery, and strategic planning.

Nexus Insights compresses that process into minutes using AI-powered intelligence engines.

Users simply describe their startup idea, and Nexus Insights generates:

* Product Analysis
* Competitor Discovery
* Feature Gap Analysis
* SWOT Analysis
* Startup Scoring
* Market Size Estimation
* Revenue Models
* Strategic Recommendations
* 90-Day Founder Roadmap
* Lead Generation
* Decision Maker Identification

---

# ✨ Features

## 🧠 AI Product Understanding

Analyzes startup ideas and extracts:

* Industry
* Target Audience
* Keywords
* Product Summary

---

## 🏆 Competitor Discovery

Finds relevant competitors and provides:

* Company Overview
* Pricing Information
* Features
* Strengths
* Weaknesses
* Target Audience

---

## 📊 Feature Gap Analysis

Identifies:

* Features competitors offer
* Missing opportunities
* Competitive weaknesses
* Market differentiation opportunities

---

## 📈 Startup Scoring Engine

Scores startup viability across:

* Market Opportunity
* Competition Risk
* Revenue Potential
* Execution Difficulty
* Investment Readiness

Produces an overall startup score.

---

## SWOT Analysis

Generates:

* Strengths
* Weaknesses
* Opportunities
* Threats

---

## 💰 Revenue Model Generator

Suggests monetization strategies such as:

* Subscription
* Freemium
* Usage-Based Pricing
* Enterprise Licensing
* Marketplace Models

---

## 🌍 Market Size Estimation

Provides:

* TAM (Total Addressable Market)
* SAM (Serviceable Available Market)
* SOM (Serviceable Obtainable Market)

---

## 🛣 Founder Roadmap

Creates a 90-day action plan with:

* Month 1 Priorities
* Month 2 Priorities
* Month 3 Priorities

---

## 🎯 Lead Generation

Identifies potential customers and target companies.

Generates:

* Lead Name
* Website
* Category
* Outreach Strategy

---

## 👥 Decision Maker Discovery

Suggests:

* Relevant Stakeholders
* Buyer Personas
* Outreach Messaging

---

## 📊 Interactive Dashboard

Visualizes insights through:

* Competitor Analysis
* Startup Health Scores
* Opportunity Charts
* Recommendation Priorities
* Feature Comparison Tables

---

# 🏗 System Architecture

## Frontend

Built with:

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS
* Zustand
* Recharts
* Shadcn UI

---

## Backend

Built with:

* Next.js API Routes
* TypeScript
* AI Service Layer
* Modular Intelligence Engines

---

## AI Layer

Primary Provider:

* Google Gemini 2.5 Flash

Fallback Provider:

* Groq

  * Llama 3.3 70B

Automatic failover ensures continued operation when Gemini rate limits are exceeded.

---

# 🔄 Analysis Pipeline

The entire platform is driven by a multi-stage AI pipeline.

## Step 1

### Product Understanding

Input:

Startup Idea

Output:

```json
{
  "industry": "",
  "audience": "",
  "keywords": [],
  "summary": ""
}
```

---

## Step 2

### Competitor Discovery

Using startup context:

* Find competitors
* Extract features
* Analyze positioning

---

## Step 3

### Parallel Intelligence Engines

Executed simultaneously using Promise.allSettled():

### Recommendation Engine

Generates:

* Product recommendations
* Strategic improvements

### Feature Gap Engine

Generates:

* Missing features
* Competitive opportunities

### SWOT Engine

Generates:

* Strengths
* Weaknesses
* Opportunities
* Threats

### Scoring Engine

Generates:

* Startup viability scores

### Revenue Model Engine

Generates:

* Monetization strategies

### Market Size Engine

Generates:

* TAM
* SAM
* SOM

### Roadmap Engine

Generates:

* 90-Day Execution Plan

### Lead Generation Engine

Generates:

* Potential customers

### Feature Comparison Engine

Builds:

* Competitive feature matrix

---

## Step 4

### Decision Maker Engine

Uses generated leads to identify:

* Buyers
* Stakeholders
* Outreach Contacts

---

## Step 5

### Dashboard Rendering

Results are stored using Zustand and rendered inside a multi-tab dashboard.

---

# 📁 Project Structure

```text
app/
├── page.tsx
├── dashboard/
│   └── page.tsx
├── api/
│   └── analyze/
│       └── route.ts

components/
├── CompetitorCard.tsx
├── RecommendationCard.tsx
├── LeadCard.tsx
├── FeatureGapCard.tsx
├── ScoringCard.tsx
├── MarketSizeCard.tsx
└── ...

src/
├── server/
│   ├── ai/
│   ├── scraping/
│   ├── search/
│   └── services/
│
├── store/
│   └── analysis-store.ts
│
├── features/
│   └── dashboard/
│
└── types/
```

---

# 🧰 Tech Stack

### Frontend

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS
* Zustand
* Recharts
* Shadcn UI

### Backend

* Next.js API Routes
* TypeScript

### AI

* Google Gemini
* Groq
* Llama 3.3 70B

### Data

* Prisma
* PostgreSQL (optional)

### Reporting

* jsPDF

---

# 🚀 Installation

```bash
git clone https://github.com/aadityaa29/nexus-insights.git

cd nexus-insights

npm install
```

Create:

```env
GEMINI_API_KEY=your_key

GROQ_API_KEY=your_key
```

Run:

```bash
npm run dev
```

---

# Future Improvements

* Real-time Competitor Scraping
* Live Market Data
* Investor Readiness Reports
* Team Builder
* Funding Recommendations
* Customer Persona Generation
* CRM Integrations
* Export to PDF & PowerPoint

---

# Author

Aditya Pachouri

B.Tech, Computer Science

Jaypee Institute of Information Technology (JIIT), Noida

GitHub: https://github.com/aadityaa29

Portfolio: https://adityapachouri.site

LinkedIn: https://linkedin.com/in/adityapachouri

---
