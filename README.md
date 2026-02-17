This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# UniLyft Global — Study Abroad Consultancy Website

## Overview

A clean, professional website for UniLyft Global with a grey/neutral color scheme, informational pages about study abroad services, and a contact form backed by Supabase for lead capture.

---

## Pages & Sections

### 1. Homepage

- **Navigation bar** with logo ("UniLyft Global") and menu items: Before You Decide, Second Opinion, Countries We Evaluate, How We Think, Outcomes
- **Hero section** with a compelling headline about studying abroad, a brief tagline, and a prominent WhatsApp CTA button
- **Overview cards** briefly introducing each section (Before You Decide, Second Opinion, etc.) with links to their respective pages
- **Footer** with company info, quick links, and contact details

### 2. Before You Decide

- Informational page helping students understand key factors before choosing to study abroad
- Covers topics like financial planning, course selection, lifestyle considerations, and visa requirements
- Clean layout with sections of text and relevant icons

### 3. Second Opinion

- Page explaining UniLyft Global's "Second Opinion" service — helping students who already have an offer or plan to validate their decision
- Highlights the value of getting expert review of existing plans
- Clear call-to-action to reach out via WhatsApp or contact form

### 4. Countries We Evaluate

- Overview page with cards for the four countries: **Australia, Dubai, Germany, UK**
- Each country card includes a brief summary of study opportunities, key highlights, and lifestyle info
- Clicking a country expands or navigates to more detailed information

### 5. How We Think

- Page explaining UniLyft Global's methodology and approach to consulting
- Covers their evaluation framework, values, and what makes their advice different
- Structured with clear sections and visual hierarchy

### 6. Outcomes

- Showcases results and success stories
- Statistics or testimonials about student placements and outcomes
- Builds trust and credibility

---

## Shared Components

### WhatsApp Support Button

- Floating WhatsApp button visible on all pages (bottom-right corner)
- Opens WhatsApp chat with pre-filled message: "Hi! I'm interested in studying abroad. Can you help me get started?"
- Phone number: +919313050017

### Contact Form

- Available on a dedicated Contact page or as a section within relevant pages
- Fields: Name, Email, Phone, Country of Interest (dropdown), Message
- Submissions stored in Supabase database for lead management
- Input validation with proper error messages

---

## Design Style

- **Color scheme**: Grey/neutral tones (#676767 primary, white background, subtle grey accents)
- **Typography**: Clean, professional sans-serif fonts
- **Layout**: Simple, standard design with good whitespace and readability
- **Responsive**: Mobile-friendly across all pages

---

## Backend (Supabase)

- **Contact submissions table** to store form inquiries (name, email, phone, country of interest, message, timestamp)
- Row-level security policies for data protection
