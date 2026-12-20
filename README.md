# Customer Sentiment Analysis Kiosk

**A touch-screen feedback kiosk that turns free-text visitor reviews into automatic sentiment analysis. Built end-to-end for the NEXORA AI Lab at MAHE Dubai.**

<p align="center">
  <img src="docs/screenshots/feedback-landing.gif" alt="Animated preview of the kiosk feedback landing screen" width="800">
</p>

## Overview

NEXORA is the AI lab at Manipal Academy of Higher Education (MAHE) Dubai, organised into four zones: Experience, Idea, Developer and Learning. This project is the feedback kiosk that was **deployed at the NEXORA lab**. Visitors walk up, pick the zone they just explored, rate it with an emoji and write a short comment.

Every review is classified by a RoBERTa sentiment model, with no manual tagging. That gives lab administrators structured, queryable feedback in place of a pile of unstructured text.

> **Problem statement:** to effectively collect and interpret customer feedback in physical environments, specifically to solve the difficulty of manually processing unstructured feedback data by automating sentiment classification to provide actionable insights for administrators.

## Features

- **Kiosk-first UX.** Large touch targets, a looping video background, animated transitions and a fade between steps, designed for a standing visitor on a tablet or wall-mounted screen.
- **Guided three-step flow.** Landing screen, then zone selection, then rating plus comment.
- **Validated input.** A schema (Zod) enforces a required rating and a comment of 1 to 250 characters, with inline errors.
- **Real-time, serverless pipeline.** Submissions are written to Firestore, which triggers a Cloud Function. The function calls the ML service and writes the sentiment result back onto the same document, with an explicit status so failures are visible.
- **Graceful failure handling.** If the model service is unreachable, the review is marked as errored instead of staying "pending" forever.
- **Native Android packaging.** The React app is wrapped with Capacitor so it can run as an installed kiosk app on an Android device.
- **Operator authentication.** Firebase Auth sign-in and sign-up pages for kiosk operators.
- **Light and dark themes** via a theme provider.

## Architecture

```
┌──────────────────────┐   addDoc()    ┌──────────────────────┐
│  React kiosk (Vite)  │ ────────────▶ │  Firestore: reviews  │
│  Capacitor / Android │               └──────────┬───────────┘
└──────────────────────┘                          │ on_document_created
                                                  ▼
                                    ┌──────────────────────────┐
                                    │ Cloud Function (Python)  │
                                    │ analyze_review_proxy     │
                                    └──────────┬───────────────┘
                                               │ POST /analyze {text}
                                               ▼
                                    ┌──────────────────────────┐
                                    │ FastAPI + RoBERTa model  │
                                    │ sentiment classification │
                                    └──────────┬───────────────┘
                                               │ result
                                               ▼
                       Firestore document updated: sentiment_analysis,
                       analysis_status = "completed" (or "error")
```

A review document looks like this:

| Field | Description |
|---|---|
| `text` | The visitor's comment |
| `rating` | Emoji rating: Disappointed, Okay, Good, Great or Excellent |
| `timestamp` | Server timestamp |
| `analysis_status` | `pending`, then `completed` |
| `sentiment_analysis` | The result object returned by the model |

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Routing | TanStack Router (hash history, so it works inside the Capacitor WebView) |
| Forms and validation | TanStack Form, Zod |
| Styling and UI | Tailwind CSS 4, Radix UI primitives, shadcn-style components, Motion (animations), Sonner (toasts), Lucide icons |
| Backend | Firebase: Firestore, Authentication, Cloud Functions (Python 3.13) |
| ML | RoBERTa sentiment model served through FastAPI |
| Mobile | Capacitor 8 (Android) |

## Screenshots

| Home | Feedback landing |
|:---:|:---:|
| ![Home](docs/screenshots/home.png) | ![Feedback landing](docs/screenshots/feedback-landing.png) |

| About | Zone selection |
|:---:|:---:|
| ![About](docs/screenshots/about.png) | ![Zone selection](docs/screenshots/zone-select.png) |

| Feedback form | Operator sign in |
|:---:|:---:|
| ![Feedback form](docs/screenshots/feedback-form.png) | ![Sign in](docs/screenshots/signin.png) |

| Operator sign up |
|:---:|
| ![Sign up](docs/screenshots/signup.png) |

## What I built

Everything in this repository, end to end:

- The kiosk UI and its multi-step flow, with animation and responsive layouts for different kiosk screen sizes.
- Form handling and validation, and the Firestore data model.
- The event-driven Cloud Function that connects the kiosk to the ML service.
- Firebase Authentication for operators.
- Android packaging with Capacitor, and deployment at the NEXORA lab.

## Project structure

```
cv-sentiment-analysis/
├── functions/                              # Firebase Cloud Function (Python)
│   ├── main.py                             # Firestore trigger -> sentiment API -> write-back
│   └── requirements.txt
├── firebase.json
└── vite-firebase-tanstack-router-template/ # React kiosk app (this folder)
    ├── src/
    │   ├── routes/                         # TanStack file-based routes
    │   ├── components/                     # Kiosk steps: home, about, zone selector, feedback form
    │   ├── components/ui/                  # Reusable UI primitives
    │   └── helpers/                        # Firebase config and auth context
    ├── android/                            # Capacitor Android project
    └── docs/screenshots/
```

## Getting started

### Requirements
- Node.js and pnpm
- Android Studio and the Android SDK (for the Android build)
- A Firebase project with Firestore and Authentication enabled

### Configure Firebase
Copy `.env.example` to `.env.local` and fill in your Firebase web app values (`VITE_PUBLIC_FIREBASE_*`).

### Run in the browser
```bash
pnpm install
pnpm dev
```

### Run on Android
1. If you haven't run the application before:
   ```bash
   pnpm install
   ```
2. Build the React app:
   ```bash
   pnpm vite build
   ```
3. Sync to Android:
   ```bash
   pnpm exec cap sync
   ```
4. Open in Android Studio:
   ```bash
   pnpm exec cap open android
   ```
5. Run the application on your connected Android device or emulator from Android Studio.

### Deploy the Cloud Function
From the repository root:
```bash
firebase deploy --only functions
```

## Acknowledgements

Created for **NEXORA Lab, MAHE Dubai**. Logos and lab branding belong to their respective owners.
