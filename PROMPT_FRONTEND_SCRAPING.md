# 🤖 PROMPT: Implementasi Frontend Fitur Web Scraping

## Context

Saya memiliki aplikasi EduBridge-AI (sistem rekomendasi jalur karir untuk mahasiswa) yang sudah memiliki frontend lengkap dengan Next.js/React dan backend FastAPI. Backend untuk fitur web scraping job sudah selesai dibuat dan siap digunakan. Saya ingin menambahkan fitur web scraping job ke frontend yang sudah ada.

## Sistem yang Sudah Ada

- Frontend: Next.js/React dengan Tailwind CSS
- Backend: FastAPI (Python) - sudah running di `http://localhost:8000`
- Authentication: JWT Token (Bearer Token)
- Design system: Modern, clean, dengan color scheme blue primary
- Struktur: Dashboard-based dengan sidebar navigation

## Fitur yang Ingin Ditambahkan

Fitur web scraping job yang memungkinkan admin/user untuk:

1. Trigger scraping job dari portal Kalibrr dan Indeed
2. Melihat riwayat scraping (logs)
3. Melihat hasil scraping (daftar job)
4. Monitoring status sistem scraping

## Backend API yang Tersedia

Base URL: `http://localhost:8000/api/v1/scraper`

### 1. POST /scraper/run

Trigger scraping manual

- Auth: Required (Bearer Token)
- Request Body:

```json
{
  "source": "kalibrr" | "indeed" | "all",
  "max_jobs": 30,
  "job_titles": ["Data Analyst", "Software Engineer"] // optional
}
```

### 2. GET /scraper/logs?limit=20

Riwayat log scraping

- Auth: Required
- Response: Array of logs dengan status, duration, jobs_found, dll

### 3. GET /scraper/jobs?source=&limit=50

Daftar job hasil scraping

- Auth: Required
- Query params: source (optional), limit (default 50)
- Response: Array of jobs dengan detail lengkap

### 4. GET /scraper/status

Status sistem scraping

- Auth: Required
- Response: total_scraped_jobs, total_processed, total_unprocessed, last_run

### 5. POST /scraper/debug?source=kalibrr

Debug scraper (untuk troubleshooting)

- Auth: Required

## Requirements Implementasi

### 1. Halaman Scraping Dashboard

Route: `/admin/scraping` atau `/scraping-dashboard`

Komponen:

- **Header**: Title + button "Mulai Scraping Baru"
- **Stats Cards** (4 cards horizontal):
  - Total Jobs Scraped
  - Jobs Processed (dengan progress %)
  - Jobs Unprocessed
  - Last Run Status
- **Scraping History Table**:
  - Columns: Source, Status, Jobs Found, Jobs Saved, Duration, Started At
  - Status badge: completed (green), running (blue), failed (red)
  - Auto-refresh setiap 10 detik jika ada status "running"
- **Quick Actions**: Buttons untuk scrape Kalibrr, Indeed, atau All

### 2. Modal Form Scraping

Trigger: Click "Mulai Scraping Baru"

Form fields:

- Source: Radio/Dropdown (Kalibrr, Indeed, All Sources)
- Max Jobs: Slider (1-100, default 30)
- Job Titles: Tags input (optional)
- Buttons: Cancel, Start Scraping

### 3. Halaman Job Results

Route: `/admin/scraping/jobs`

Komponen:

- **Filter Section**: Filter by source, status, search
- **Jobs Table**:
  - Columns: Job Title, Company, Location, Source, Skills, Salary, Status, Scraped At
  - Pagination: 20 items per page
  - Click job → open detail modal

### 4. Modal Job Detail

- Show full job information
- Link to original posting
- Button "Mark as Processed"

## Technical Requirements

1. **API Service Layer**:
   - Buat service file untuk handle semua API calls
   - Include auth token di setiap request
   - Handle error responses

2. **Custom Hooks**:
   - `useScrapingStatus()` - fetch status
   - `useScrapingLogs(autoRefresh)` - fetch logs dengan auto-refresh
   - `useScrapedJobs(source, limit)` - fetch jobs

3. **Components**:
   - `StatsCard` - reusable stats card
   - `ScrapingFormModal` - form untuk trigger scraping
   - `LogsTable` - table untuk logs
   - `JobsTable` - table untuk jobs
   - `StatusBadge` - badge untuk status

4. **State Management**:
   - Loading states untuk semua async operations
   - Error handling dengan toast notifications
   - Form validation

5. **Styling**:
   - Ikuti design system yang sudah ada
   - Responsive design (mobile, tablet, desktop)
   - Tailwind CSS classes
   - Color scheme: Blue primary, Green success, Red error, Orange warning

## Design Guidelines

1. **Layout**: Gunakan pattern yang sama dengan halaman lain di sistem
2. **Typography**: Consistent dengan sistem (headings bold, body normal)
3. **Spacing**: p-6/p-8 untuk sections, gap-4/gap-6 untuk elements
4. **Components**:
   - Buttons: rounded-lg dengan hover effect
   - Cards: bg-white rounded-lg shadow
   - Tables: hover:bg-gray-50 untuk rows
   - Badges: rounded-full px-2 py-1 text-xs

## Behavior Requirements

1. **Auto-refresh**: Table logs auto-refresh setiap 10 detik jika ada status "running"
2. **Loading states**: Show skeleton atau spinner saat loading
3. **Error handling**: Show toast notification untuk error
4. **Success feedback**: Show toast notification setelah trigger scraping
5. **Responsive**: Mobile-friendly dengan collapsible table atau cards

## Authentication

- Token disimpan di localStorage dengan key 'token'
- Attach token di header: `Authorization: Bearer ${token}`
- Handle 401 → redirect ke login page
- Handle 403 → show access denied message

## Deliverables

Tolong buatkan:

1. API service layer (`services/scrapingService.js`)
2. Custom hooks (`hooks/useScraping.js`)
3. Reusable components (StatsCard, ScrapingFormModal, dll)
4. Halaman Scraping Dashboard (page component)
5. Halaman Job Results (page component)
6. Navigation link di sidebar/menu

## Additional Notes

- Backend scraping berjalan sebagai background task, jadi response langsung kembali
- Gunakan polling/auto-refresh untuk update status real-time
- Pertimbangkan pagination untuk data yang banyak
- Add loading skeletons untuk better UX
- Test semua error scenarios

## Example Code Structure

```
src/
├── services/
│   └── scrapingService.js
├── hooks/
│   └── useScraping.js
├── components/
│   └── scraping/
│       ├── StatsCard.jsx
│       ├── ScrapingFormModal.jsx
│       ├── LogsTable.jsx
│       ├── JobsTable.jsx
│       └── StatusBadge.jsx
└── pages/
    └── admin/
        └── scraping/
            ├── index.jsx (Dashboard)
            └── jobs.jsx (Job Results)
```

---

**Tolong implementasikan fitur ini dengan mengikuti pattern dan design system yang sudah ada di aplikasi. Pastikan code clean, reusable, dan well-documented. Terima kasih!**
