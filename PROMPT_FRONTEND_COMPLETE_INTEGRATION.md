# 🚀 PROMPT: Implementasi Frontend Lengkap - EduBridge AI dengan Integrasi Scraping

## 📋 CONTEXT

Saya memiliki aplikasi **EduBridge-AI** (sistem rekomendasi jalur karir untuk mahasiswa) dengan:

- **Frontend**: Next.js/React dengan Tailwind CSS (sudah ada dan lengkap)
- **Backend**: FastAPI (Python) - running di `http://localhost:8000`
- **Authentication**: JWT Token (Bearer Token)
- **Design System**: Ikuti sistem yang ada sekarang

Backend untuk fitur web scraping dan integrasinya dengan sistem analisis **sudah selesai dibuat dan siap digunakan**.

---

## 🎯 TUJUAN IMPLEMENTASI

Saya ingin menambahkan 2 fitur baru ke frontend yang sudah ada:

### 1. **Fitur Web Scraping Job** (Halaman Admin/Management)

Dashboard untuk mengelola scraping job dari portal Kalibrr dan Indeed:

- Trigger scraping manual
- Monitor riwayat scraping
- Lihat hasil scraping (daftar job)
- Dashboard status sistem

### 2. **Integrasi Market Insights** (Enhancement Halaman Analysis)

Menampilkan data real-time dari hasil scraping di halaman analisis:

- Market insights (salary, demand, companies)
- Skill demand percentage untuk setiap skill gap
- Top skills in demand
- Salary range dari data real

---

## 🔗 BACKEND API YANG TERSEDIA

Base URL: `http://localhost:8000/api/v1`

### A. SCRAPING ENDPOINTS

#### 1. POST /scraper/run

**Fungsi**: Trigger scraping manual (background task)
**Auth**: Required (Bearer Token)
**Request Body**:

```json
{
  "source": "kalibrr" | "indeed" | "all",
  "max_jobs": 30,
  "job_titles": ["Data Analyst", "Software Engineer"]  // optional
}
```

**Response**:

```json
{
  "success": true,
  "message": "Scraping 'kalibrr' dimulai sebagai background task...",
  "data": {
    "source": "kalibrr",
    "max_jobs": 30,
    "status": "running"
  }
}
```

#### 2. GET /scraper/logs?limit=20

**Fungsi**: Riwayat log scraping
**Auth**: Required
**Response**:

```json
{
  "success": true,
  "data": {
    "total": 5,
    "logs": [
      {
        "id": "uuid",
        "source": "kalibrr",
        "status": "completed" | "running" | "failed",
        "jobs_found": 30,
        "jobs_saved": 28,
        "duration_seconds": 45.2,
        "error": null,
        "started_at": "2024-01-15T10:30:00",
        "finished_at": "2024-01-15T10:30:45"
      }
    ]
  }
}
```

#### 3. GET /scraper/jobs?source=&limit=50

**Fungsi**: Daftar job hasil scraping
**Auth**: Required
**Query Params**:

- `source` (optional): "kalibrr" | "indeed"
- `limit` (optional): default 50
  **Response**:

```json
{
  "success": true,
  "data": {
    "total": 50,
    "jobs": [
      {
        "id": "uuid",
        "source": "kalibrr",
        "job_title": "Data Analyst",
        "company": "PT Tech Indonesia",
        "location": "Jakarta",
        "job_type": "Full-time",
        "salary_min": 8000000,
        "salary_max": 12000000,
        "skills": ["Python", "SQL", "Tableau"],
        "url": "https://...",
        "scraped_at": "2024-01-15T10:30:00",
        "is_processed": false
      }
    ]
  }
}
```

#### 4. GET /scraper/status

**Fungsi**: Status sistem scraping
**Auth**: Required
**Response**:

```json
{
  "success": true,
  "data": {
    "total_scraped_jobs": 1250,
    "total_processed": 1100,
    "total_unprocessed": 150,
    "last_run": {
      "source": "kalibrr",
      "status": "completed",
      "started_at": "2024-01-15T10:30:00"
    },
    "available_sources": ["kalibrr", "indeed"]
  }
}
```

#### 5. POST /scraper/process

**Fungsi**: Manual trigger processing (backup)
**Auth**: Required
**Response**:

```json
{
  "success": true,
  "message": "Berhasil memproses 50 jobs dan update 5 job roles",
  "data": {
    "processed": 50,
    "updated_roles": 5,
    "roles": ["Data Analyst", "Software Engineer", ...]
  }
}
```

#### 6. GET /scraper/insights/{job_role_id}

**Fungsi**: Market insights untuk job role tertentu
**Auth**: Required
**Response**:

```json
{
  "success": true,
  "data": {
    "available": true,
    "total_postings": 45,
    "data_sources": ["kalibrr", "indeed"],
    "last_updated": "2024-01-15T10:30:00",
    "salary_insights": {
      "available": true,
      "min": 8000000,
      "max": 15000000,
      "average": 11500000,
      "median": 12000000
    },
    "top_companies": [
      { "company": "Tokopedia", "postings": 5 },
      { "company": "Gojek", "postings": 4 }
    ],
    "top_skills": [
      { "skill": "Python", "count": 42, "percentage": 93.3 },
      { "skill": "SQL", "count": 38, "percentage": 84.4 }
    ],
    "location_distribution": [
      { "location": "Jakarta", "count": 30 },
      { "location": "Bandung", "count": 8 }
    ],
    "job_type_distribution": {
      "Full-time": 40,
      "Remote": 5
    }
  }
}
```

### B. ANALYSIS ENDPOINT (ENHANCED)

#### POST /analysis/start

**Fungsi**: Mulai analisis gap (SUDAH ENHANCED dengan market insights)
**Auth**: Required
**Request Body**:

```json
{
  "transcript_id": "uuid",
  "job_role_id": "uuid"
}
```

**Response** (ENHANCED):

```json
{
  "session_id": "uuid",
  "job_role": {
    "id": "uuid",
    "title": "Data Analyst",
    "industry": "Technology"
  },
  "match_score": 68.5,
  "readiness_level": "Hampir Siap",
  "matched_skills": [...],
  "skill_gaps": [
    {
      "skill_name": "Python",
      "category": "Programming Languages",
      "importance": "required",
      "priority": "high",
      "gap_type": "missing",
      "current_confidence": 0,
      "market_demand": 93.3,           // ← NEW!
      "market_priority": "high"        // ← NEW!
    }
  ],
  "strengths": [...],
  "analysis_text": "...",
  "estimated_weeks": 12,
  "roadmap": [...],
  "final_advice": "...",
  "market_insights": {                 // ← NEW!
    "available": true,
    "total_postings": 45,
    "salary_insights": {...},
    "top_skills": [...],
    "top_companies": [...],
    "location_distribution": [...]
  }
}
```

---

## 📐 STRUKTUR IMPLEMENTASI YANG DIMINTA

### PART 1: Fitur Web Scraping (Halaman Baru)

#### 1.1 Halaman: Scraping Dashboard

**Route**: `/admin/scraping` atau `/scraping-dashboard`

**Layout**:

```
┌─────────────────────────────────────────────────────┐
│ Header: "Web Scraping Job Portal"                  │
│ Button: "Mulai Scraping Baru"                      │
├─────────────────────────────────────────────────────┤
│ Stats Cards (4 cards horizontal):                  │
│ [Total Jobs] [Processed] [Unprocessed] [Last Run]  │
├─────────────────────────────────────────────────────┤
│ Scraping History Table:                            │
│ Source | Status | Jobs Found | Duration | Time     │
│ ─────────────────────────────────────────────────  │
│ kalibrr | ✅ completed | 30 | 45.2s | 10:30 AM    │
│ indeed  | 🔄 running   | -  | -     | 10:35 AM    │
└─────────────────────────────────────────────────────┘
```

**Requirements**:

- Stats cards fetch dari `GET /scraper/status`
- Table fetch dari `GET /scraper/logs?limit=20`
- Auto-refresh table setiap 10 detik jika ada status "running"
- Status badge: completed (green), running (blue + pulse), failed (red)
- Button "Mulai Scraping Baru" → open modal

#### 1.2 Modal: Form Scraping Baru

**Trigger**: Click button "Mulai Scraping Baru"

**Form Fields**:

1. **Source** (Required):
   - Radio buttons atau Dropdown
   - Options: "Semua Sumber", "Kalibrr", "Indeed"
   - Default: "Semua Sumber"

2. **Max Jobs** (Required):
   - Slider atau Range Input
   - Range: 1 - 100
   - Default: 30
   - Show current value

3. **Job Titles** (Optional):
   - Text input dengan comma separator
   - Placeholder: "Data Analyst, Software Engineer, Product Manager"
   - Helper text: "Kosongkan untuk menggunakan daftar default"

4. **Buttons**:
   - "Batal" (secondary)
   - "Mulai Scraping" (primary, disabled saat loading)

**Behavior**:

- Submit → `POST /scraper/run`
- Show loading state
- Success → Close modal, show toast "Scraping dimulai!", refresh dashboard
- Error → Show error message di modal

#### 1.3 Halaman: Job Results

**Route**: `/admin/scraping/jobs` atau `/scraping-jobs`

**Layout**:

```
┌─────────────────────────────────────────────────────┐
│ Header: "Hasil Scraping Jobs"                      │
├─────────────────────────────────────────────────────┤
│ Filters:                                           │
│ [Source: All ▼] [Search: ___________] [🔄 Refresh] │
├─────────────────────────────────────────────────────┤
│ Jobs Table:                                        │
│ Title | Company | Location | Source | Skills | ... │
│ ─────────────────────────────────────────────────  │
│ Data Analyst | Tokopedia | Jakarta | kalibrr | ... │
│ (clickable untuk detail)                           │
└─────────────────────────────────────────────────────┘
```

**Requirements**:

- Fetch dari `GET /scraper/jobs?source=&limit=50`
- Filter by source (dropdown)
- Search by job title or company (debounced)
- Pagination: 20 items per page
- Skills: Show max 3 chips + "+N more"
- Salary: Format "Rp 8jt - 12jt"
- Click job title → open detail modal

### PART 2: Integrasi Market Insights (Enhancement Halaman Existing)

#### 2.1 Enhancement: Analysis Result Page

**Route**: `/analysis/result/{session_id}` (existing page)

**Tambahkan Section Baru**: Market Insights Card

**Layout Addition**:

```
┌─────────────────────────────────────────────────────┐
│ [Existing: Match Score, Readiness Level]           │
├─────────────────────────────────────────────────────┤
│ 📊 Market Insights                                 │
│ Based on 45 real job postings                      │
│                                                     │
│ 💰 Salary Range:                                   │
│ Rp 8jt - 15jt (avg: Rp 11.5jt)                    │
│                                                     │
│ 🔥 Top Skills in Demand:                          │
│ [Python 93%] [SQL 84%] [Tableau 62%] ...          │
│                                                     │
│ 🏢 Top Companies Hiring:                          │
│ • Tokopedia (5 openings)                          │
│ • Gojek (4 openings)                              │
│                                                     │
│ 📍 Job Locations:                                 │
│ Jakarta (67%) | Bandung (18%) | ...               │
└─────────────────────────────────────────────────────┘
```

**Requirements**:

- Data dari `analysis.market_insights` (sudah include di response)
- Show only if `market_insights.available === true`
- If not available, show message: "Market insights belum tersedia. Jalankan scraping untuk mendapatkan data real-time."
- Salary format: "Rp Xjt - Yjt"
- Skills: Show top 10 dengan demand percentage
- Companies: Show top 5
- Locations: Show top 5 dengan percentage

#### 2.2 Enhancement: Skill Gap Display

**Component**: Skill Gap Item (existing component)

**Tambahkan**: Market Demand Indicator

**Layout Addition**:

```
┌─────────────────────────────────────────────────────┐
│ Python                                              │
│ [required] [high priority]                         │
│                                                     │
│ Market Demand: Very High (93.3%)                   │
│ [████████████████████░░] 93%                       │
│ 🔥 This skill is highly sought after!              │
└─────────────────────────────────────────────────────┘
```

**Requirements**:

- Show market demand bar if `gap.market_demand` exists
- Color coding:
  - > = 70%: Red (Very High)
  - > = 50%: Orange (High)
  - > = 30%: Yellow (Medium)
  - < 30%: Gray (Low)
- Show fire emoji + note if demand >= 70%
- Demand bar animated (smooth fill)

---

## 💻 TECHNICAL REQUIREMENTS

### 1. API Service Layer

Buat file: `src/services/scrapingService.js` atau `src/api/scraping.ts`

**Required Functions**:

```javascript
export const scrapingService = {
  // Scraping operations
  runScraper: (data) => POST /scraper/run
  getLogs: (limit) => GET /scraper/logs
  getJobs: (source, limit) => GET /scraper/jobs
  getStatus: () => GET /scraper/status
  processJobs: () => POST /scraper/process

  // Market insights
  getInsights: (jobRoleId) => GET /scraper/insights/{id}
  getGeneralInsights: () => GET /scraper/insights
}
```

**Auth Header**:

```javascript
const getAuthHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
  },
});
```

### 2. Custom Hooks

Buat file: `src/hooks/useScraping.js`

**Required Hooks**:

```javascript
// Fetch scraping status
export const useScrapingStatus = () => {
  // Return: { data, loading, error, refetch }
};

// Fetch logs dengan auto-refresh
export const useScrapingLogs = (autoRefresh = false) => {
  // Auto-refresh setiap 10 detik jika ada status "running"
  // Return: { data, loading, error, refetch }
};

// Fetch scraped jobs
export const useScrapedJobs = (source = "", limit = 50) => {
  // Return: { data, loading, error, refetch }
};

// Fetch market insights
export const useMarketInsights = (jobRoleId = null) => {
  // Return: { data, loading, error, refetch }
};
```

### 3. Reusable Components

**Required Components**:

```
components/
├── scraping/
│   ├── StatsCard.jsx           // Stats card dengan icon
│   ├── StatusBadge.jsx         // Status badge (completed/running/failed)
│   ├── ScrapingFormModal.jsx   // Form modal untuk trigger scraping
│   ├── LogsTable.jsx           // Table riwayat scraping
│   ├── JobsTable.jsx           // Table hasil scraping
│   └── JobDetailModal.jsx      // Modal detail job
└── analysis/
    ├── MarketInsightsCard.jsx  // Market insights display
    ├── SkillGapItem.jsx        // Enhanced skill gap dengan demand
    └── DemandIndicator.jsx     // Market demand bar
```

### 4. Pages

**Required Pages**:

```
pages/
├── scraping/
│   ├── dashboard.jsx           // Scraping dashboard
│   └── jobs.jsx                // Job results page
└── analysis/
    └── result.jsx              // Enhanced dengan market insights
```

### 5. State Management

- Loading states untuk semua async operations
- Error handling dengan toast notifications
- Form validation
- Auto-refresh logic untuk logs

### 6. Styling

- Ikuti design system yang sudah ada
- Tailwind CSS classes
- Responsive design (mobile, tablet, desktop)
- Color scheme:
  - Primary: Blue (#3B82F6)
  - Success: Green (#10B981)
  - Warning: Orange (#F59E0B)
  - Danger: Red (#EF4444)

---

## 🎨 DESIGN GUIDELINES

### Typography

- Headings: `font-bold text-2xl` atau `text-3xl`
- Body: `font-normal text-base`
- Small text: `text-sm` atau `text-xs`

### Spacing

- Section padding: `p-6` atau `p-8`
- Card padding: `p-4` atau `p-6`
- Gap between elements: `gap-4` atau `gap-6`

### Components Style

- **Buttons**: `rounded-lg` dengan hover effect
- **Cards**: `bg-white rounded-lg shadow`
- **Tables**: `border-collapse` dengan `hover:bg-gray-50`
- **Badges**: `rounded-full px-2 py-1 text-xs`
- **Modals**: Centered dengan backdrop `bg-black bg-opacity-50`

### Responsive Breakpoints

```css
sm: 640px   // Mobile
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
```

---

## 🔄 USER FLOW

### Flow 1: Trigger Scraping

```
1. User navigates to /admin/scraping
2. Click "Mulai Scraping Baru"
3. Modal opens
4. User selects:
   - Source: Kalibrr
   - Max jobs: 30
   - Job titles: (optional)
5. Click "Mulai Scraping"
6. POST /scraper/run
7. Show loading
8. Success → Close modal, show toast, refresh dashboard
9. Table shows new log with status "running"
10. Auto-refresh every 10s until status changes
11. When completed → Show final stats
```

### Flow 2: View Analysis with Market Insights

```
1. User completes transcript upload
2. User selects job role
3. Click "Mulai Analisis"
4. POST /analysis/start
5. Response includes market_insights
6. Navigate to result page
7. Display:
   - Match score
   - Skill gaps (with market demand)
   - Market insights card
   - Roadmap
8. User sees:
   - "Python needed - 93% market demand!"
   - Salary range: Rp 8jt - 15jt
   - Top companies hiring
```

---

## ⚠️ IMPORTANT NOTES

### 1. Auto-Refresh Logic

```javascript
// Hanya refresh jika ada log dengan status "running"
const hasRunning = logs.some((log) => log.status === "running");
if (hasRunning) {
  const interval = setInterval(fetchLogs, 10000);
  return () => clearInterval(interval);
}
```

### 2. Error Handling

```javascript
// Handle 401 → redirect to login
if (error.status === 401) {
  router.push("/login");
}

// Handle 500 → show error toast
if (error.status === 500) {
  toast.error("Server error. Please try again.");
}
```

### 3. Loading States

- Show skeleton loaders untuk cards
- Show spinner untuk tables
- Disable buttons saat loading
- Show "Loading..." text

### 4. Data Formatting

```javascript
// Salary formatting
const formatSalary = (amount) => {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}jt`;
  }
  return amount.toLocaleString("id-ID");
};

// Date formatting
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString("id-ID");
};

// Relative time
const getRelativeTime = (dateString) => {
  // "2 hours ago", "1 day ago", etc.
};
```

---

## ✅ DELIVERABLES

Tolong implementasikan:

### 1. API Service Layer

- [x] `services/scrapingService.js` dengan semua functions

### 2. Custom Hooks

- [x] `hooks/useScraping.js` dengan semua hooks

### 3. Components

- [x] `components/scraping/StatsCard.jsx`
- [x] `components/scraping/StatusBadge.jsx`
- [x] `components/scraping/ScrapingFormModal.jsx`
- [x] `components/scraping/LogsTable.jsx`
- [x] `components/scraping/JobsTable.jsx`
- [x] `components/analysis/MarketInsightsCard.jsx`
- [x] `components/analysis/SkillGapItem.jsx` (enhanced)

### 4. Pages

- [x] `pages/scraping/dashboard.jsx`
- [x] `pages/scraping/jobs.jsx`
- [x] `pages/analysis/result.jsx` (enhanced)

### 5. Navigation

- [x] Add link di sidebar/menu untuk "Scraping Dashboard"

### 6. Testing

- [x] Test semua flow end-to-end
- [x] Test error scenarios
- [x] Test responsive design
- [x] Test auto-refresh logic

---

## 🎯 ACCEPTANCE CRITERIA

### Fitur Scraping:

- ✅ User bisa trigger scraping dari UI
- ✅ User bisa lihat riwayat scraping dengan status real-time
- ✅ User bisa lihat hasil scraping (daftar job)
- ✅ Auto-refresh bekerja untuk status "running"
- ✅ Stats cards menampilkan data akurat
- ✅ Error handling bekerja dengan baik

### Integrasi Market Insights:

- ✅ Analysis result menampilkan market insights
- ✅ Skill gaps menampilkan market demand
- ✅ Salary range ditampilkan dengan format yang benar
- ✅ Top skills dan companies ditampilkan
- ✅ Handle case ketika market insights tidak tersedia

### General:

- ✅ Responsive di mobile, tablet, desktop
- ✅ Loading states di semua async operations
- ✅ Error messages user-friendly
- ✅ Design konsisten dengan sistem yang ada
- ✅ Code clean dan well-documented

---

## 📚 REFERENCE FILES

Untuk detail implementasi, lihat:

- `INTEGRATION_IMPLEMENTATION_COMPLETE.md` - Backend implementation details
- `FRONTEND_INTEGRATION_UPDATE.md` - Frontend integration guide
- `API_ENDPOINTS_SUMMARY.md` - API reference
- `EXAMPLE_IMPLEMENTATION.md` - Code examples

---

## 🚀 EXPECTED RESULT

Setelah implementasi selesai:

1. **Halaman Scraping Dashboard** yang fully functional dengan:
   - Stats cards real-time
   - Riwayat scraping dengan auto-refresh
   - Form untuk trigger scraping baru

2. **Halaman Job Results** dengan:
   - Filter dan search
   - Pagination
   - Detail modal

3. **Enhanced Analysis Page** dengan:
   - Market insights card
   - Skill demand indicators
   - Salary information
   - Top companies dan skills

4. **Seamless Integration** antara scraping dan analysis:
   - Data scraping otomatis update JobRole
   - Analysis menggunakan data real-time
   - User mendapat insights yang akurat

---

**Tolong implementasikan semua fitur di atas dengan mengikuti pattern dan design system yang sudah ada di aplikasi. Pastikan code clean, reusable, dan well-documented. Terima kasih!** 🙏
