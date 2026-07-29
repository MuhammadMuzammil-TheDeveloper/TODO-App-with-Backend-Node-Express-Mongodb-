# DonorHub — Project Requirements Document

**Tagline:** Connecting Blood Donors with Those in Need, Instantly.
**Status:** Draft
**Version:** 0.1

---

## 1. Problem Statement

In medical emergencies, finding compatible blood donors quickly is often a major challenge. Patients and their families frequently rely on social media posts, messaging apps, or personal contacts to request blood, making the process slow, unreliable, and stressful. Many willing donors are never informed about nearby emergencies, while hospitals and blood banks may struggle to locate eligible donors in time.

The absence of a centralized, real-time platform results in delays that can put patients' lives at risk.

## 2. Solution

DonorHub is a smart blood donation platform that connects blood donors, recipients, and hospitals through a centralized system. Users can create emergency blood requests, while eligible donors receive instant notifications based on their blood group and location. The platform simplifies the donation process with real-time request management, donor availability tracking, and secure communication, enabling faster responses during critical situations and helping save lives.

---

## 3. User Roles / Personas

| Role | Description | Core Needs |
|---|---|---|
| Donor | Registered individual willing to donate | Easy availability toggle, minimal false alarms, privacy control |
| Recipient / Requester | Patient or family member needing blood | Fast request creation, visibility into matched donors, trust |
| Hospital / Blood Bank | Institutional user | Verify requests, view donor pool, manage inventory |
| Admin | Platform operator | Moderate abuse, verify accounts, monitor system health |

---

## 4. UI/UX Requirements

### 4.1 Design Principles
- **Speed over polish in emergencies** — the emergency request flow must be completable in under 60 seconds, minimal taps, minimal required fields.
- **Clarity under stress** — large touch targets, high-contrast red/white emergency theme, no ambiguous icons.
- **Trust signals** — verified badges (hospital-verified requests, verified donors), visible donation history/counts.
- **Calm mode vs. Emergency mode** — the app has two visual states: a normal/browse state (calmer palette) and an active-emergency state (urgent red accents, persistent banner) when a nearby request matches the user.

### 4.2 Key Screens (Mobile — Donor/Recipient app)
1. **Onboarding & Verification** — phone/email OTP, blood group entry (optionally verified via uploaded report/hospital record later), location permission, notification permission.
2. **Home / Dashboard** — availability toggle (Available/Not Available), nearby active requests feed, donation history/streak.
3. **Create Emergency Request** — blood group, units needed, urgency level, hospital/location (map picker + auto-detect), patient condition notes, contact preference.
4. **Request Detail / Match View** — request status, list of notified/responding donors, ETA, in-app chat or masked call.
5. **Donor Profile** — blood group, last donation date, eligibility countdown (e.g., 90-day rule), badges/history.
6. **Notifications Center** — incoming match alerts, request status updates.
7. **Chat / Contact Screen** — masked-number calling or in-app messaging between donor and requester.
8. **Settings & Privacy** — location sharing granularity, notification radius, account/data controls.

### 4.3 Key Screens (Web — Hospital/Admin portal)
1. **Hospital Dashboard** — active requests originating from or verified by the hospital, blood bank inventory levels.
2. **Request Verification Panel** — approve/flag requests to reduce fake/abusive requests.
3. **Donor Pool Search** — filter by blood group, distance, last donation date, eligibility.
4. **Admin Panel** — user verification queue, abuse reports, analytics (requests fulfilled %, response times).

### 4.4 Design System
- Component library: consistent buttons, form fields, cards, badges across mobile and web.
- Accessibility: WCAG-compliant contrast ratios, screen-reader labels (critical given emergency-use context), support for large text.

---

## 5. Application Flow

### 5.1 Core Flow — Emergency Request → Match → Contact
1. Requester opens app → taps "Request Blood" → fills minimal required form (blood group, units, location, urgency) → submits.
2. Backend matching engine queries donor pool filtered by: compatible blood group, geofenced radius, availability status, eligibility (last donation date).
3. Matched donors receive push notification with request summary + "Respond" / "Not available" actions.
4. Donor taps "Respond" → requester is notified in real time → both parties see each other's status on the Request Detail screen.
5. In-app masked communication established → donor proceeds to donation location.
6. Requester (or hospital) marks request as "Fulfilled" → donor's donation history updates, eligibility countdown resets.

### 5.2 Secondary Flows
- **Donor availability management** — toggle availability, set notification radius, pause notifications temporarily.
- **Hospital-initiated request** — hospital verifies/creates a request on behalf of a patient, broadening trust and reducing fake requests.
- **Fake request handling** — flagged requests routed to admin queue; repeat offenders restricted.
- **Recurring reminders** — eligible-again notification once a donor's cooldown period ends.

### 5.3 High-Level System Flow
```
[Recipient App] --create request--> [Backend API] --geo+bloodtype query--> [Matching Engine]
        |                                                                          |
        |<---------------------------- push notification -------------------------|
        v
[Donor App] --accept/decline--> [Backend API] --status update--> [Recipient App / Hospital Portal]
```

---

## 6. Tech Stack (Proposed)

### 6.1 Mobile App (Android — primary, per current dev environment)
- **Language/Framework:** Java, native Android (Android Studio) — consistent with existing dev setup.
- **Architecture:** MVVM with Repository pattern.
- **Local storage:** Room (for offline caching of profile/requests).
- **Push notifications:** Firebase Cloud Messaging (FCM) — critical for real-time alerts.
- **Maps/Location:** Google Maps SDK + Fused Location Provider.
- **Networking:** Retrofit + OkHttp.

*(iOS app, if pursued later, would be a separate native build or a future cross-platform migration — to be decided in a later scope discussion.)*

### 6.2 Web Portal (Hospital/Admin)
- **Frontend:** React (with a component library for consistent design system across web).
- **State management:** React Query / Redux Toolkit (for real-time request states).
- **Hosting:** Static hosting (Vercel/Netlify) or served via backend.

### 6.3 Backend
- **API layer:** REST (or GraphQL if flexible querying across donor/hospital data is needed).
- **Language/Framework options:** Node.js (Express/NestJS) or Java (Spring Boot) — Spring Boot may align well given Java familiarity from mobile side.
- **Database:** PostgreSQL (relational — users, requests, donation history) + Redis (caching, geospatial queries via GEO commands or PostGIS extension on Postgres).
- **Real-time layer:** WebSockets or Firebase Realtime DB for live request/match status updates.
- **Auth:** JWT-based auth, OTP verification (Twilio/Firebase Auth).
- **Geospatial matching:** PostGIS or Redis GEO for radius-based donor queries.

### 6.4 Infrastructure
- **Cloud provider:** AWS / GCP (either fine; GCP pairs naturally with Firebase services).
- **CI/CD:** GitHub Actions.
- **Monitoring:** Firebase Crashlytics (mobile), Sentry (backend/web).

---

## 7. Non-Functional Requirements
- **Latency:** Match notification delivery under 10 seconds from request creation.
- **Security/Privacy:** Encrypted storage of health-adjacent data (blood group, medical notes); masked contact info between donor and requester; compliance considerations for handling health data.
- **Scalability:** System should handle geographically clustered spikes (e.g., mass casualty events) without notification delays.
- **Availability:** High-uptime target given life-critical use case.

---

## 8. Open Questions / To Be Decided
- MVP platform priority: Android-only first, or Android + Web portal simultaneously?
- Blood group verification: self-reported only, or require hospital/lab record upload?
- iOS support timeline.
- Backend language final decision (Node.js vs Spring Boot).
