# MediConnect - Product Requirements Document

## Original Problem Statement
> "I need to build an app that takes the input of symptoms from user suggests what happened and best doctors near by and also help to connect with them through the video call on the app and also user can order the medicines from the app and call the lab technician to home to collect sample, and can also book the appointment"

## Architecture
- **Frontend**: React 19 + React Router + Tailwind + shadcn/ui + Lucide icons + Sonner toasts
- **Backend**: FastAPI + Motor (async MongoDB) + JWT auth (PyJWT + bcrypt)
- **AI**: GPT-5.2 via `emergentintegrations` library using EMERGENT_LLM_KEY
- **Design**: Organic/Earthy (Sage Green #2D4A22, Terracotta #D96C4E, Bone White #F9F8F6) — Cabinet Grotesk + Manrope fonts

## User Personas
- **Primary**: Adults (25-55) who want quick doctor access without waiting rooms.
- **Secondary**: Caregivers booking medicines/lab tests for elderly family members.

## Core Requirements (Static)
1. AI-powered symptom analysis → suggested conditions + specialist
2. Doctor directory with specialty filters + distance + ratings
3. Appointment booking with calendar + time-slot picker
4. Video consultation room (mocked UI, chat)
5. Pharmacy with cart & Cash-on-Delivery checkout
6. Lab home sample collection (select tests, schedule technician visit)
7. Unified dashboard (stats + recent items)
8. JWT auth with protected routes

## What's Been Implemented (Feb 2026 — v1)
- ✅ JWT auth (register / login / me) with bcrypt hashing
- ✅ GPT-5.2 symptom analyzer with JSON parse + safe fallback
- ✅ 8 seed doctors, 8 medicines, 8 lab tests on startup
- ✅ Appointments CRUD (auto-generated video room ID)
- ✅ Orders (COD) with total calculation
- ✅ Lab bookings with price-sum + assigned technician
- ✅ Cart persisted in localStorage
- ✅ All pages: Landing, Auth, Dashboard, Symptoms, Doctors, DoctorDetail (calendar booking), VideoRoom (mocked), Pharmacy, Cart, Lab
- ✅ Testing agent: 20/20 backend tests passing; frontend verified rendering seed data.

## MOCKED / Deferred
- **MOCKED**: Video consultation (static image + fake chat) — no real WebRTC/Twilio/Daily
- **MOCKED**: Payments (Cash-on-Delivery only; no Stripe integration)
- Deferred: E-prescription upload, doctor-side portal, push notifications, real-time chat

## Prioritized Backlog
### P0
- Real video calling (Twilio/Daily.co integration)
- Stripe payment gateway for medicine & lab checkout

### P1
- Doctor login portal (accept/reschedule appointments)
- Prescription PDF upload during checkout for Rx-required medicines
- SMS/email reminders for upcoming appointments (Twilio / SendGrid)
- Validate appointment time against doctor's `available_slots` on backend

### P2
- Real-time chat during consultation (websockets)
- Health records (upload + view)
- Family profiles (book for dependents)
- Rating/review submission after consultation
- Rate limiting on auth & LLM endpoints

## Test Credentials
- Email: `test@mediconnect.app`
- Password: `test1234`
