# AI-Powered Video CV & Smart Recruitment App
## Product Design Document

---

## 1. Core Product Vision

### Mission Statement
Create a revolutionary recruitment platform that transforms traditional CVs into engaging video-first profiles, leveraging AI to match talent with opportunities faster, more accurately, and with greater human connection.

### Value Proposition
- **For Job Seekers**: Showcase personality, communication skills, and cultural fit through video CVs that stand out in a crowded market
- **For Employers**: Discover candidates beyond paper qualifications, reduce time-to-hire, and improve hiring quality through AI-powered matching and video-first screening

### Key Differentiators
- Video-first approach (not video as an add-on)
- AI-powered matching using natural language processing and video analysis
- Real-time collaboration tools for hiring teams
- Seamless mobile-first experience
- Privacy-first architecture with granular control

---

## 2. User Personas

### Persona 1: Job Seeker - "Alex, The Career Changer"

**Demographics:**
- Age: 28-35
- Location: Urban/Suburban
- Tech-savviness: High
- Device: iPhone/Android (primary device)

**Goals:**
- Stand out from traditional CV submissions
- Showcase soft skills and personality
- Find roles that match values and culture
- Get faster feedback on applications
- Track application status in real-time

**Pain Points:**
- Traditional CVs don't reflect personality
- Long application processes
- Lack of feedback from employers
- Difficulty expressing communication skills on paper
- Time-consuming application processes

**Behavior:**
- Active on LinkedIn and job boards
- Values authenticity and transparency
- Prefers mobile-first experiences
- Expects instant notifications
- Wants to see company culture before applying

---

### Persona 2: Employer - "Sarah, The Talent Acquisition Manager"

**Demographics:**
- Age: 32-45
- Role: HR/Talent Acquisition
- Company Size: 50-500 employees
- Device: iPhone/Android + Desktop

**Goals:**
- Reduce time-to-hire by 40%
- Improve candidate quality and cultural fit
- Screen candidates efficiently before interviews
- Collaborate with hiring team seamlessly
- Build a strong employer brand

**Pain Points:**
- Too many unqualified applications
- Time-consuming resume screening
- Difficulty assessing soft skills from CVs
- Lack of team collaboration tools
- Poor candidate experience reflects on brand

**Behavior:**
- Reviews applications on mobile during commutes
- Needs quick decision-making tools
- Values data-driven insights
- Requires team collaboration features
- Expects professional, polished candidate experience

---

## 3. User Flows

### Flow 1: Job Seeker - Complete Profile & Apply

1. **Onboarding**
   - Welcome screen → Account creation (email/social)
   - Profile type selection (Job Seeker/Employer)
   - Permission requests (camera, microphone, notifications)

2. **Profile Setup**
   - Basic info (name, location, current role)
   - Skills & experience input
   - Video CV recording/upload
   - Profile photo upload
   - Portfolio/links attachment

3. **Discovery**
   - Browse jobs feed
   - Filter by role, location, salary
   - View job details
   - Watch employer intro videos

4. **Application**
   - Tap "Apply" on job listing
   - Review application requirements
   - Submit existing video CV or record custom response
   - Add cover note (optional)
   - Submit application

5. **Tracking**
   - View application status dashboard
   - Receive notifications (viewed, shortlisted, interview)
   - Respond to employer messages
   - Schedule interviews

---

### Flow 2: Employer - Post Job & Review Candidates

1. **Onboarding**
   - Welcome screen → Company account creation
   - Company verification
   - Team member invitations

2. **Job Posting**
   - Create new job listing
   - Add job details (title, description, requirements)
   - Record/upload company intro video
   - Set salary range and benefits
   - Publish job

3. **Candidate Review**
   - Receive application notifications
   - Browse candidate pipeline (New → Shortlisted → Interview → Offer)
   - Watch candidate video CVs
   - Review AI match score and insights
   - Shortlist or reject candidates

4. **Collaboration**
   - Share candidate with team
   - Add internal notes and ratings
   - Schedule interviews
   - Send messages to candidates

5. **Decision**
   - Compare shortlisted candidates
   - Make offer or rejection
   - Provide feedback to candidates

---

## 4. Screen Inventory

### Job Seeker Screens

#### Onboarding & Authentication
1. **Splash Screen**
2. **Welcome Screen**
3. **Sign Up / Sign In**
4. **Role Selection**
5. **Permission Requests**

#### Profile Management
6. **Profile Setup - Basic Info**
7. **Profile Setup - Skills & Experience**
8. **Video CV Recording**
9. **Video CV Preview & Edit**
10. **Profile Photo Upload**
11. **Portfolio & Links**
12. **Profile Complete**

#### Job Discovery
13. **Home Feed (Jobs)**
14. **Job Details**
15. **Job Filters**
16. **Saved Jobs**
17. **Search Results**

#### Applications
18. **Application Form**
19. **Custom Video Response**
20. **Application Submitted**

#### Tracking & Communication
21. **Applications Dashboard**
22. **Application Status Detail**
23. **Messages Inbox**
24. **Message Thread**
25. **Interview Scheduling**
26. **Notifications Center**

#### Settings
27. **Profile Settings**
28. **Privacy Settings**
29. **Account Settings**
30. **Help & Support**

---

### Employer Screens

#### Onboarding & Authentication
31. **Splash Screen**
32. **Welcome Screen**
33. **Company Sign Up**
34. **Company Verification**
35. **Team Invitation**

#### Job Management
36. **Dashboard (Overview)**
37. **Create Job Posting**
38. **Job Posting Details**
39. **Company Video Recording**
40. **Active Jobs List**
41. **Job Analytics**

#### Candidate Management
42. **Candidate Pipeline (Kanban)**
43. **Candidate Profile View**
44. **Video CV Player**
45. **AI Insights Panel**
46. **Candidate Comparison**
47. **Internal Notes**

#### Collaboration
48. **Team Dashboard**
49. **Share Candidate**
50. **Interview Scheduler**
51. **Team Messages**

#### Communication
52. **Messages Inbox**
53. **Message Thread**
54. **Templates Library**

#### Settings
55. **Company Profile**
56. **Team Management**
57. **Billing & Subscription**
58. **Settings**

---

## 5. Screen Descriptions & UI Elements

### Job Seeker Screens

#### 1. Splash Screen
**Purpose:** Brand introduction and app loading

**UI Elements:**
- Full-screen gradient background (brand colors)
- Centered app logo with subtle scale animation
- Loading indicator (minimal dot animation)
- Tagline: "Your story, your way"

**Design Notes:**
- 2-3 second duration
- Smooth fade transition to Welcome

---

#### 2. Welcome Screen
**Purpose:** First impression and value proposition

**UI Elements:**
- Hero illustration/video (subtle loop)
- Large headline: "Stand Out with Video"
- Subheadline: "Create your video CV and connect with opportunities that match your story"
- Primary CTA: "Get Started" (glassmorphic button)
- Secondary CTA: "Sign In" (text link)
- Bottom indicator dots (3 pages)

**Design Notes:**
- Swipeable onboarding cards (3 total)
- Smooth page transitions
- Auto-advance option

---

#### 3. Sign Up / Sign In
**Purpose:** Authentication

**UI Elements:**
- App logo (top center)
- Tab switcher (Sign Up / Sign In)
- Email input field (glassmorphic)
- Password input field
- "Continue with Google/Apple" buttons (card-based)
- Terms & Privacy links (small text, bottom)
- Primary CTA: "Continue" (disabled until valid input)

**Design Notes:**
- Clean, minimal form
- Real-time validation
- Password strength indicator
- Biometric login option after first sign-in

---

#### 4. Role Selection
**Purpose:** Route user to appropriate experience

**UI Elements:**
- Headline: "I am a..."
- Two large cards:
  - Job Seeker card (icon, title, description)
  - Employer card (icon, title, description)
- Cards have subtle hover/press animations
- Bottom: "Skip for now" link

**Design Notes:**
- Equal visual weight for both options
- Clear iconography
- Can be changed later in settings

---

#### 5. Permission Requests
**Purpose:** Request necessary permissions

**UI Elements:**
- Illustration explaining permission
- Headline: "Enable Camera & Microphone"
- Description: "Record your video CV and respond to opportunities"
- "Allow" button (primary)
- "Not Now" link (secondary)
- Permission cards appear one at a time

**Design Notes:**
- Contextual explanations
- Can skip and request later
- Progressive disclosure

---

#### 6. Profile Setup - Basic Info
**Purpose:** Collect essential user information

**UI Elements:**
- Progress indicator (top, 1/4)
- Headline: "Tell us about yourself"
- Form fields:
  - Full Name (text input)
  - Current Role (text input with autocomplete)
  - Location (location picker)
  - Email (pre-filled, editable)
- "Next" button (bottom, sticky)
- "Skip" link (top right)

**Design Notes:**
- Single column layout
- Large touch targets
- Smart autocomplete for roles
- Smooth keyboard handling

---

#### 7. Profile Setup - Skills & Experience
**Purpose:** Capture professional background

**UI Elements:**
- Progress indicator (2/4)
- Headline: "Your experience"
- Skills input (chip-based, autocomplete)
- Experience timeline:
  - Add experience card (company, role, dates, description)
  - Reorderable list
- Education section (optional)
- "Next" button
- "Back" button

**Design Notes:**
- Drag-to-reorder experiences
- Chip-based skill selection
- Add/remove cards dynamically
- Validation on required fields

---

#### 8. Video CV Recording
**Purpose:** Record primary video CV

**UI Elements:**
- Camera preview (full screen, rounded corners)
- Recording controls (bottom overlay):
  - Record button (large, center)
  - Flip camera (top left)
  - Timer (top center, MM:SS)
  - Close/back (top left)
- Tips card (dismissible, bottom):
  - "Speak clearly"
  - "Show enthusiasm"
  - "Keep it under 2 minutes"
- Recording indicator (red dot, pulsing)

**Design Notes:**
- Full-screen camera view
- Real-time filters (optional, subtle)
- Auto-focus and exposure
- Can pause and resume
- Maximum 3-minute recording

---

#### 9. Video CV Preview & Edit
**Purpose:** Review and refine video CV

**UI Elements:**
- Video player (large, center)
- Play/pause controls
- Trim handles (start/end)
- Filters (optional, bottom carousel)
- Action buttons:
  - "Retake" (secondary)
  - "Use This Video" (primary)
- Thumbnail preview (bottom)

**Design Notes:**
- Smooth playback
- Precise trim controls
- Real-time filter preview
- Can retake multiple times

---

#### 10. Profile Photo Upload
**Purpose:** Add profile picture

**UI Elements:**
- Circular photo preview (large, center)
- "Take Photo" button
- "Choose from Library" button
- "Skip" link
- Photo editor (crop, rotate, filters)

**Design Notes:**
- Circular crop guide
- Instant preview
- Optional step

---

#### 11. Portfolio & Links
**Purpose:** Attach additional materials

**UI Elements:**
- Progress indicator (4/4)
- Headline: "Showcase your work"
- Link input fields:
  - LinkedIn
  - Portfolio/Website
  - GitHub (optional)
  - Other links (add more)
- File upload (resume PDF, optional)
- "Complete Profile" button

**Design Notes:**
- URL validation
- Icon indicators for link types
- Drag-to-reorder links
- File size limits shown

---

#### 12. Profile Complete
**Purpose:** Celebrate completion and guide next steps

**UI Elements:**
- Success animation (confetti or checkmark)
- Headline: "You're all set!"
- Subheadline: "Your profile is ready. Start exploring opportunities."
- "Browse Jobs" button (primary, large)
- "View My Profile" link (secondary)

**Design Notes:**
- Celebratory micro-interactions
- Clear next action
- Can access profile later

---

#### 13. Home Feed (Jobs)
**Purpose:** Primary job discovery interface

**UI Elements:**
- Top bar:
  - App logo/name (left)
  - Search icon (right)
  - Notifications icon (right)
- Filter chips (scrollable, below top bar):
  - All, Remote, Full-time, Part-time, Contract
- Job cards (vertical list):
  - Company logo (circular, top left)
  - Job title (bold, large)
  - Company name
  - Location & type badges
  - Salary range (if available)
  - "Applied" badge (if applicable)
  - Video preview thumbnail (small, right)
  - Swipe actions: Save, Quick Apply
- Pull-to-refresh
- Infinite scroll
- Floating "Create Video CV" button (if incomplete)

**Design Notes:**
- Card-based layout with shadows
- Smooth scrolling
- Lazy loading images
- Swipe gestures for quick actions
- Empty state: "No jobs found" with illustration

---

#### 14. Job Details
**Purpose:** Comprehensive job information

**UI Elements:**
- Sticky header:
  - Back button
  - Share icon
  - Save icon
- Hero section:
  - Company logo (large)
  - Job title
  - Company name
  - Location & type badges
  - Salary range
- Company video player (prominent, top)
- Tab navigation:
  - Description
  - Requirements
  - Company Info
  - Similar Jobs
- Content sections (scrollable):
  - Job description (formatted text)
  - Requirements list
  - Benefits list
  - Company overview
- Sticky bottom bar:
  - "Apply Now" button (primary, full-width)
  - "Message Employer" link (secondary)

**Design Notes:**
- Smooth tab transitions
- Collapsible sections
- Rich text formatting
- Video autoplay on scroll (muted)
- Sticky CTA always visible

---

#### 15. Job Filters
**Purpose:** Refine job search

**UI Elements:**
- Modal overlay (bottom sheet)
- Header: "Filters" with "Reset" and "Apply" buttons
- Filter sections (accordion):
  - Job Type (checkboxes)
  - Location (search + map)
  - Salary Range (slider)
  - Industry (multi-select)
  - Experience Level (radio buttons)
  - Remote Options (toggle)
- "Clear All" button (top)
- "Show X Results" button (sticky bottom)

**Design Notes:**
- Bottom sheet pattern
- Smooth accordion animations
- Real-time result count
- Can apply multiple filters

---

#### 16. Saved Jobs
**Purpose:** Access bookmarked positions

**UI Elements:**
- Header: "Saved Jobs" with edit button
- Job cards (similar to feed, with remove option)
- Empty state: "No saved jobs" with illustration
- Sort options (dropdown): Date saved, Salary, Relevance

**Design Notes:**
- Swipe-to-delete
- Edit mode for bulk actions
- Sync across devices

---

#### 17. Search Results
**Purpose:** Display search query results

**UI Elements:**
- Search bar (sticky top, with query)
  - Back button
  - Clear button
  - Filter icon
- Results count: "X jobs found"
- Job cards (same as feed)
- "No results" state with suggestions

**Design Notes:**
- Instant search results
- Search history (optional)
- Suggested searches
- Typo tolerance

---

#### 18. Application Form
**Purpose:** Submit job application

**UI Elements:**
- Progress indicator (top)
- Job preview card (collapsed, top)
- Form sections:
  - "Use my video CV" (toggle, default on)
  - Custom video response (optional, record button)
  - Cover note (text area, optional)
  - Resume upload (optional, if not in profile)
- Application preview (collapsible)
- "Submit Application" button (primary, bottom)
- "Save as Draft" link

**Design Notes:**
- Clear, simple form
- Optional fields clearly marked
- Real-time character count
- Can save and return later

---

#### 19. Custom Video Response
**Purpose:** Record job-specific video answer

**UI Elements:**
- Prompt/question display (top)
- Camera preview (full screen)
- Recording controls (same as Video CV)
- Tips card (contextual to question)
- "Skip" option

**Design Notes:**
- Same recording interface as main CV
- Question-specific guidance
- Can record multiple takes

---

#### 20. Application Submitted
**Purpose:** Confirm successful submission

**UI Elements:**
- Success animation
- Headline: "Application sent!"
- Subheadline: "We'll notify you when [Company] views your application"
- Estimated response time (if available)
- Action buttons:
  - "View Application" (primary)
  - "Browse More Jobs" (secondary)
- Share success (optional, social)

**Design Notes:**
- Positive reinforcement
- Clear next steps
- Can track from here

---

#### 21. Applications Dashboard
**Purpose:** Track all applications

**UI Elements:**
- Header: "My Applications" with filter icon
- Status tabs (horizontal scroll):
  - All, Pending, Viewed, Shortlisted, Interview, Offer, Rejected
- Application cards (list):
  - Company logo & name
  - Job title
  - Applied date
  - Status badge (color-coded)
  - Last update timestamp
  - Status-specific actions
- Empty state: "No applications yet"
- Stats card (top, optional): Total, Active, Responses

**Design Notes:**
- Color-coded status system
- Real-time updates
- Pull-to-refresh
- Tap card to view details

---

#### 22. Application Status Detail
**Purpose:** Detailed application tracking

**UI Elements:**
- Back button & job title (header)
- Status timeline (vertical):
  - Applied (checkmark)
  - Viewed (checkmark/clock)
  - Shortlisted (checkmark/clock)
  - Interview (scheduled/upcoming)
  - Offer/Rejection (final)
- Company message (if any, card)
- Your video CV (playable)
- Job details (collapsed section)
- Actions:
  - "Withdraw Application" (if pending)
  - "Message Employer" (if available)

**Design Notes:**
- Visual timeline
- Real-time status updates
- Interactive timeline points
- Smooth animations

---

#### 23. Messages Inbox
**Purpose:** Communication hub

**UI Elements:**
- Header: "Messages" with search icon
- Conversation list:
  - Avatar (company logo or user)
  - Name/Company name
  - Last message preview
  - Timestamp
  - Unread badge (if any)
- Empty state: "No messages yet"
- "New Message" button (floating, bottom right)

**Design Notes:**
- Chat-like interface
- Unread indicators
- Real-time updates
- Swipe actions (archive, delete)

---

#### 24. Message Thread
**Purpose:** Individual conversation view

**UI Elements:**
- Header:
  - Back button
  - Avatar & name
  - Info icon (profile)
- Message bubbles:
  - Sent (right, brand color)
  - Received (left, gray)
  - Timestamps (subtle)
  - Read receipts (if applicable)
- Input bar (bottom, sticky):
  - Text input
  - Attachment icon
  - Send button
- Video message option (long press)

**Design Notes:**
- Standard chat UI patterns
- Smooth scrolling
- Typing indicators
- Media support (images, videos)

---

#### 25. Interview Scheduling
**Purpose:** Book interview slots

**UI Elements:**
- Header: "Schedule Interview"
- Calendar view (month)
  - Available slots (highlighted)
  - Selected date (accent color)
  - Unavailable dates (grayed)
- Time slots (list, below calendar):
  - Available times (selectable cards)
  - "No slots available" message
- Selected slot preview (card)
- "Confirm Booking" button
- Timezone indicator

**Design Notes:**
- Interactive calendar
- Clear availability
- Timezone handling
- Confirmation required

---

#### 26. Notifications Center
**Purpose:** Centralized notification hub

**UI Elements:**
- Header: "Notifications" with "Mark all read"
- Notification groups:
  - Today
  - This Week
  - Earlier
- Notification cards:
  - Icon (type-specific)
  - Title (bold)
  - Message
  - Timestamp
  - Unread indicator
  - Action button (if applicable)
- Empty state: "All caught up!"
- Settings link (bottom)

**Design Notes:**
- Grouped by time
- Swipe to mark read/delete
- Tap to navigate to relevant screen
- Badge count on tab

---

#### 27. Profile Settings
**Purpose:** Manage profile information

**UI Elements:**
- Profile header:
  - Photo (editable)
  - Name & role
  - "Edit" button
- Settings sections:
  - Personal Info (expandable)
  - Video CV (replace/edit)
  - Skills & Experience
  - Portfolio & Links
  - Visibility Settings
- "Save Changes" button (sticky)

**Design Notes:**
- Inline editing
- Section-based organization
- Auto-save option
- Validation feedback

---

#### 28. Privacy Settings
**Purpose:** Control profile visibility

**UI Elements:**
- Header: "Privacy"
- Toggle switches:
  - "Profile visible to employers"
  - "Allow employers to contact me"
  - "Show my video CV to all"
  - "Show application status"
- Data & Privacy section:
  - "Download my data"
  - "Delete account"
- Explanatory text for each option

**Design Notes:**
- Clear, simple toggles
- Contextual help text
- Destructive actions require confirmation

---

#### 29. Account Settings
**Purpose:** Manage account preferences

**UI Elements:**
- Settings list:
  - Notifications (submenu)
  - Language & Region
  - Appearance (Light/Dark/Auto)
  - Security (password, 2FA)
  - Payment (if premium)
  - Help & Support
  - About
  - Sign Out
- Version number (bottom)

**Design Notes:**
- Standard settings pattern
- Clear section headers
- Icons for each item
- Destructive actions at bottom

---

#### 30. Help & Support
**Purpose:** User assistance

**UI Elements:**
- Search bar (top)
- FAQ categories:
  - Getting Started
  - Video CV
  - Applications
  - Account
- Popular articles (cards)
- "Contact Support" button
- Live chat option (if available)

**Design Notes:**
- Searchable FAQ
- Clear categorization
- Multiple support channels
- Helpful illustrations

---

### Employer Screens

#### 31-35. Employer Onboarding (Similar to Job Seeker)
**Variations:**
- Company information fields
- Verification process
- Team member invitations
- Company video recording

---

#### 36. Dashboard (Overview)
**Purpose:** Employer's command center

**UI Elements:**
- Header: Company name with profile icon
- Stats cards (grid, top):
  - Active Jobs
  - New Applications
  - Interviews Scheduled
  - Offers Pending
- Quick actions (cards):
  - "Post New Job"
  - "Review Candidates"
  - "View Analytics"
- Recent activity feed:
  - New applications
  - Candidate updates
  - Team actions
- "View All Jobs" link

**Design Notes:**
- At-a-glance metrics
- Quick access to common actions
- Real-time updates
- Customizable widgets

---

#### 37. Create Job Posting
**Purpose:** Publish new job opportunity

**UI Elements:**
- Progress indicator (top, 4 steps)
- Form sections:
  - Job Title (text input)
  - Job Type (picker)
  - Location (picker + remote toggle)
  - Salary Range (slider)
  - Description (rich text editor)
  - Requirements (bulleted list)
  - Benefits (tags)
  - Application Questions (optional)
- Company video section:
  - "Record/Upload Company Video" button
  - Preview player
- "Preview" button
- "Publish Job" button (primary, bottom)

**Design Notes:**
- Step-by-step wizard
- Auto-save drafts
- Rich text formatting
- Video is optional but encouraged
- Validation on required fields

---

#### 38. Job Posting Details
**Purpose:** View and edit published job

**UI Elements:**
- Header: Job title with "Edit" button
- Status badge (Active/Paused/Closed)
- Job preview (same as job seeker view)
- Analytics section:
  - Views
  - Applications
  - Conversion rate
- Actions:
  - "Edit Job"
  - "Pause/Resume"
  - "Close Job"
  - "Duplicate Job"
  - "Delete Job"

**Design Notes:**
- Read-only view with edit option
- Analytics integration
- Status management
- Destructive actions require confirmation

---

#### 39. Company Video Recording
**Purpose:** Record company introduction video

**UI Elements:**
- Same interface as job seeker video recording
- Tips specific to company videos:
  - "Show your office/team"
  - "Explain company culture"
  - "Highlight benefits"
- Can upload pre-recorded video
- Preview and edit options

**Design Notes:**
- Encourages authentic company representation
- Can be reused across multiple jobs
- Optional but recommended

---

#### 40. Active Jobs List
**Purpose:** Manage all job postings

**UI Elements:**
- Header: "Active Jobs" with "New Job" button
- Filter tabs: All, Active, Paused, Closed
- Job cards (list):
  - Job title
  - Status badge
  - Applications count (with badge)
  - Posted date
  - Quick actions (swipe):
    - Pause
    - Edit
    - View Candidates
- Empty state: "No jobs posted yet"
- Search bar (optional)

**Design Notes:**
- Quick status overview
- Swipe actions for efficiency
- Application count highlights urgency
- Easy navigation to candidates

---

#### 41. Job Analytics
**Purpose:** Performance insights for job posting

**UI Elements:**
- Header: Job title with date range picker
- Key metrics (cards):
  - Total Views
  - Applications Received
  - Video CV Views
  - Conversion Rate
- Charts:
  - Applications over time (line chart)
  - Application sources (pie chart)
  - Candidate demographics (bar chart)
- Export data button
- Comparison to other jobs (optional)

**Design Notes:**
- Visual data representation
- Actionable insights
- Export functionality
- Trend analysis

---

#### 42. Candidate Pipeline (Kanban)
**Purpose:** Visual candidate management

**UI Elements:**
- Header: Job title with filter/search
- Kanban columns (horizontal scroll):
  - New (default)
  - Shortlisted
  - Interview
  - Offer
  - Rejected
- Candidate cards (draggable):
  - Photo/avatar
  - Name
  - Role match score (AI)
  - Applied date
  - Quick preview (video thumbnail)
- Empty columns show "Drop candidates here"
- "Add Note" quick action
- Column statistics (count badges)

**Design Notes:**
- Drag-and-drop interface
- Visual workflow
- Real-time updates
- Mobile-optimized horizontal scroll
- Swipe to move between columns

---

#### 43. Candidate Profile View
**Purpose:** Comprehensive candidate information

**UI Elements:**
- Sticky header:
  - Back button
  - Candidate name
  - Actions menu (share, note, message)
- Profile sections:
  - Photo & basic info (card)
  - Video CV player (prominent)
  - AI Match Score (card, expandable)
  - Skills & Experience (timeline)
  - Education
  - Portfolio links
  - Application answers (if any)
- Action buttons (sticky bottom):
  - "Shortlist" / "Move to Interview"
  - "Reject"
  - "Message"
  - "Schedule Interview"

**Design Notes:**
- Comprehensive view
- Easy action access
- AI insights prominent
- Smooth scrolling
- Can compare with other candidates

---

#### 44. Video CV Player
**Purpose:** Watch candidate video CV

**UI Elements:**
- Full-screen video player
- Standard controls:
  - Play/pause
  - Progress bar
  - Volume
  - Fullscreen toggle
- Playback speed (0.5x, 1x, 1.5x, 2x)
- Timestamp notes (add markers)
- Transcript (optional, toggle)
- "Watch Again" button
- Share with team (button)

**Design Notes:**
- High-quality playback
- Note-taking capability
- Speed control for efficiency
- Transcript for accessibility

---

#### 45. AI Insights Panel
**Purpose:** AI-powered candidate analysis

**UI Elements:**
- Slide-up panel (bottom sheet)
- Match score (large, top, color-coded)
- Insights sections:
  - Skills Match (percentage)
  - Experience Level
  - Communication Style (from video)
  - Cultural Fit Indicators
  - Red Flags (if any)
- Expandable details for each insight
- "How we calculate this" link
- Dismissible

**Design Notes:**
- Transparent AI explanations
- Actionable insights
- Not prescriptive, informative
- Can be hidden if preferred

---

#### 46. Candidate Comparison
**Purpose:** Side-by-side candidate evaluation

**UI Elements:**
- Header: "Compare Candidates" with "Add/Remove" button
- Comparison grid:
  - Candidate cards (swipeable, 2-3 visible)
  - Comparison metrics (rows):
    - Match Score
    - Experience Years
    - Skills Match
    - Video Quality
    - Response Time
  - Side-by-side video players (optional)
- "Select Best" button
- Individual action buttons per candidate

**Design Notes:**
- Efficient comparison tool
- Key metrics highlighted
- Can compare up to 3-4 candidates
- Mobile-optimized layout

---

#### 47. Internal Notes
**Purpose:** Team collaboration on candidates

**UI Elements:**
- Notes list (chronological):
  - Author avatar & name
  - Note content
  - Timestamp
  - Edit/delete (if author)
- Add note input (bottom, sticky):
  - Text area
  - @mention team members
  - Attach files (optional)
  - "Post Note" button
- Private notes toggle (if permission)

**Design Notes:**
- Thread-like interface
- Team mentions
- Rich text support
- Notification on mentions

---

#### 48. Team Dashboard
**Purpose:** Team activity overview

**UI Elements:**
- Header: "Team" with "Invite" button
- Team members list:
  - Avatar
  - Name & role
  - Activity status
  - Actions (if admin)
- Recent team activity feed
- Team statistics (optional)
- "Manage Permissions" (admin only)

**Design Notes:**
- Clear team hierarchy
- Activity visibility
- Role-based permissions
- Easy member management

---

#### 49. Share Candidate
**Purpose:** Share candidate with team

**UI Elements:**
- Modal overlay
- Candidate preview (card, top)
- Share options:
  - Team members (checkboxes)
  - External share (link generation)
  - Email share
- Message/note (optional)
- "Share" button
- Privacy notice

**Design Notes:**
- Multiple share methods
- Privacy controls
- Quick team selection
- Link expiration option

---

#### 50. Interview Scheduler
**Purpose:** Schedule candidate interviews

**UI Elements:**
- Header: Candidate name
- Calendar view (same as job seeker)
- Time slot selection
- Interview details form:
  - Interview type (video/phone/in-person)
  - Interviewers (multi-select)
  - Meeting link (if video)
  - Location (if in-person)
  - Notes (optional)
- "Send Invitation" button
- Template options (quick fill)

**Design Notes:**
- Efficient scheduling
- Multiple interviewer support
- Automatic calendar integration
- Email/SMS notifications

---

#### 51. Team Messages
**Purpose:** Internal team communication

**UI Elements:**
- Similar to job seeker messages
- Team channels (optional)
- Direct messages
- Group conversations
- File sharing
- Candidate context (link to profile)

**Design Notes:**
- Standard chat interface
- Context-aware
- Team collaboration focus

---

#### 52-54. Employer Messages (Similar to Job Seeker)
**Variations:**
- Candidate context in messages
- Template library for common responses
- Bulk messaging (if premium)

---

#### 55. Company Profile
**Purpose:** Manage company information

**UI Elements:**
- Company logo (editable)
- Company name & industry
- Description (rich text)
- Location & size
- Website & social links
- Company video (replaceable)
- "Save Changes" button

**Design Notes:**
- Brand management
- Public-facing information
- Video showcase
- Auto-save option

---

#### 56. Team Management
**Purpose:** Manage team members and permissions

**UI Elements:**
- Team members list:
  - Avatar, name, email
  - Role badge
  - Permissions summary
  - Actions (edit, remove)
- "Invite Team Member" button
- Role definitions (expandable)
- Permission matrix (admin view)

**Design Notes:**
- Clear role hierarchy
- Granular permissions
- Easy invitation flow
- Activity logs (optional)

---

#### 57. Billing & Subscription
**Purpose:** Manage subscription and payments

**UI Elements:**
- Current plan card:
  - Plan name
  - Features list
  - Renewal date
  - Price
- Plan comparison (if not on highest tier)
- "Upgrade" / "Change Plan" buttons
- Payment method:
  - Card on file
  - "Update Payment" button
- Billing history (list)
- Invoice downloads

**Design Notes:**
- Clear pricing tiers
- Easy upgrade path
- Transparent billing
- Secure payment handling

---

#### 58. Employer Settings
**Purpose:** Account and app preferences

**UI Elements:**
- Similar to job seeker settings
- Additional sections:
  - Company settings
  - Team settings
  - Billing
  - API access (if applicable)
- Standard: Notifications, Appearance, Security, etc.

**Design Notes:**
- Comprehensive settings
- Company-specific options
- Clear organization

---

## 6. Modern Mobile UI Patterns

### Navigation Patterns
- **Bottom Tab Navigation** (Primary): Home, Applications/Messages, Profile, Settings
- **Top Tab Navigation** (Secondary): For filtering and categorization within screens
- **Stack Navigation**: For hierarchical flows (onboarding, settings)
- **Modal Navigation**: For temporary actions (filters, quick actions)
- **Drawer Navigation**: Optional, for less frequent actions

### Interaction Patterns
- **Swipe Gestures**:
  - Swipe right: Save/Quick action
  - Swipe left: Delete/Archive
  - Swipe down: Refresh
  - Swipe up: Expand/Show more
- **Pull-to-Refresh**: All list screens
- **Infinite Scroll**: Job feeds, candidate lists
- **Drag-and-Drop**: Candidate pipeline, reordering
- **Long Press**: Context menus, quick actions
- **Haptic Feedback**: Button presses, success states, errors

### Layout Patterns
- **Card-Based Design**: Primary content container
- **Bottom Sheets**: Filters, actions, details
- **Floating Action Buttons**: Primary actions (contextual)
- **Sticky Headers/Footers**: Navigation, CTAs
- **Collapsible Sections**: Long content, FAQs
- **Progressive Disclosure**: Onboarding, complex forms

### Feedback Patterns
- **Loading States**: Skeleton screens (preferred over spinners)
- **Empty States**: Illustrations with helpful messages
- **Error States**: Clear messages with recovery actions
- **Success States**: Subtle animations, confirmations
- **Toast Notifications**: Non-intrusive feedback
- **Progress Indicators**: Multi-step processes

### Animation Principles
- **Micro-interactions**: Button presses, card taps
- **Page Transitions**: Smooth, 300ms duration
- **List Animations**: Staggered entry, smooth scrolling
- **State Changes**: Smooth color/opacity transitions
- **Gesture Feedback**: Immediate visual response
- **Loading Animations**: Subtle, non-distracting

---

## 7. Light & Dark Mode Design Principles

### Light Mode
**Color Palette:**
- **Background**: #FFFFFF (primary), #F5F5F7 (secondary)
- **Surface**: #FFFFFF (cards), #FAFAFA (elevated)
- **Text**: #1D1D1F (primary), #6E6E73 (secondary), #86868B (tertiary)
- **Brand**: #007AFF (primary), #5856D6 (accent)
- **Success**: #34C759
- **Warning**: #FF9500
- **Error**: #FF3B30
- **Border**: #E5E5EA (subtle)

**Principles:**
- High contrast for readability (WCAG AA minimum)
- Subtle shadows for depth (0-8px elevation)
- Glassmorphism: 10-20% opacity overlays
- Card elevation: 1-4px shadows
- Warm grays for secondary elements

---

### Dark Mode
**Color Palette:**
- **Background**: #000000 (primary), #1C1C1E (secondary)
- **Surface**: #1C1C1E (cards), #2C2C2E (elevated)
- **Text**: #FFFFFF (primary), #EBEBF5 (secondary, 60% opacity), #EBEBF5 (tertiary, 30% opacity)
- **Brand**: #0A84FF (primary, adjusted for dark), #5E5CE6 (accent)
- **Success**: #30D158
- **Warning**: #FF9F0A
- **Error**: #FF453A
- **Border**: #38383A (subtle)

**Principles:**
- True black base (#000000) for OLED efficiency
- Reduced contrast for comfort (not pure white text)
- Elevated surfaces use lighter grays
- Glassmorphism: 15-25% opacity (slightly more visible)
- Softer shadows (glow effects instead of hard shadows)
- Brand colors adjusted for dark backgrounds

---

### Implementation Guidelines
- **Automatic Switching**: Respect system preference (iOS/Android)
- **Manual Override**: Allow user preference in settings
- **Smooth Transitions**: 200ms fade between modes
- **Image Handling**: Slight opacity reduction in dark mode for comfort
- **Video Players**: Dark controls in dark mode
- **Icons**: Adaptive colors, maintain contrast
- **Status Bar**: Light content in dark mode, dark content in light mode

---

## 8. Design Style Guidelines

### Typography
**Font System:**
- **Primary Font**: SF Pro (iOS) / Roboto (Android) / System default
- **Headings**: 
  - H1: 34px, Bold, -0.5px tracking
  - H2: 28px, Bold, -0.3px tracking
  - H3: 22px, Semibold
  - H4: 20px, Semibold
- **Body**:
  - Large: 17px, Regular
  - Medium: 15px, Regular
  - Small: 13px, Regular
- **Labels**: 15px, Semibold
- **Captions**: 12px, Regular

**Hierarchy:**
- Clear size differentiation
- Consistent line heights (1.2-1.5x)
- Adequate spacing between elements

---

### Spacing System
**Base Unit**: 4px
- **XS**: 4px
- **S**: 8px
- **M**: 16px
- **L**: 24px
- **XL**: 32px
- **XXL**: 48px

**Application:**
- Card padding: 16px (M)
- Section spacing: 24px (L)
- Screen margins: 16px (M)
- Element gaps: 8-16px (S-M)

---

### Glassmorphism Implementation
**Characteristics:**
- **Background**: Blurred backdrop (20-40px blur)
- **Opacity**: 10-30% (light mode), 15-35% (dark mode)
- **Border**: 1px solid, 20-30% opacity
- **Shadow**: Subtle, soft shadows
- **Content**: Fully opaque text/icons

**Use Cases:**
- Modal overlays
- Bottom sheets
- Floating action buttons
- Navigation bars
- Card overlays (subtle)

**Avoid:**
- Overuse (maintains hierarchy)
- Low contrast text
- Performance-heavy on low-end devices

---

### Card Design
**Structure:**
- Rounded corners: 12-16px radius
- Padding: 16px (standard)
- Shadow: 0-8px elevation
- Border: Optional, 1px, subtle color
- Background: Surface color (adaptive)

**Variations:**
- **Standard Card**: 12px radius, 16px padding
- **Compact Card**: 8px radius, 12px padding
- **Elevated Card**: 16px radius, 20px padding, stronger shadow
- **Interactive Card**: Hover/press states, subtle scale (0.98x)

---

### Button Styles
**Primary Button:**
- Background: Brand color (solid)
- Text: White
- Height: 44-50px (touch target)
- Corner radius: 12px
- Padding: 16px horizontal
- Shadow: Subtle (optional)

**Secondary Button:**
- Background: Transparent
- Border: 1px, brand color
- Text: Brand color
- Same dimensions as primary

**Tertiary Button:**
- Background: Transparent
- Text: Brand color or gray
- No border
- Smaller padding

**States:**
- Default, Pressed (0.95x scale, darker), Disabled (50% opacity), Loading (spinner)

---

### Iconography
**Style:**
- **Line Icons**: 1.5-2px stroke weight
- **Filled Icons**: For selected/active states
- **Size System**: 16px, 20px, 24px, 32px
- **Consistency**: Single icon set (SF Symbols / Material Icons)

**Usage:**
- Clear, recognizable symbols
- Consistent stroke weight
- Adequate touch targets (44px minimum)
- Semantic meaning

---

### Color Usage
**Brand Colors:**
- Primary: Actions, CTAs, links
- Accent: Highlights, badges
- Use sparingly for emphasis

**Semantic Colors:**
- Success: Confirmations, positive states
- Warning: Cautions, pending states
- Error: Errors, destructive actions
- Info: Informational messages

**Neutral Colors:**
- Text hierarchy (primary, secondary, tertiary)
- Backgrounds and surfaces
- Borders and dividers

---

### Animation Guidelines
**Duration:**
- Micro-interactions: 150-200ms
- Page transitions: 300ms
- Modal appearances: 250ms
- Loading states: Variable

**Easing:**
- **Ease-out**: Most interactions (natural feel)
- **Ease-in-out**: Page transitions
- **Spring**: Bouncy, playful interactions (sparingly)

**Principles:**
- Purposeful (not decorative)
- Performance-conscious (60fps target)
- Respect reduced motion preferences
- Consistent timing across app

---

## 9. Accessibility Considerations

### Visual Accessibility
- **Contrast Ratios**: WCAG AA minimum (4.5:1 for text)
- **Text Scaling**: Support up to 200% system font size
- **Color Independence**: Don't rely solely on color for information
- **Focus Indicators**: Clear focus states for keyboard navigation

### Motor Accessibility
- **Touch Targets**: Minimum 44x44px (iOS), 48x48dp (Android)
- **Gesture Alternatives**: Button alternatives for swipe actions
- **Error Prevention**: Confirmation for destructive actions
- **Time Limits**: No time limits, or extendable

### Cognitive Accessibility
- **Clear Language**: Simple, concise copy
- **Consistent Navigation**: Predictable patterns
- **Error Messages**: Clear, actionable feedback
- **Help Text**: Contextual assistance

### Audio/Video Accessibility
- **Captions**: All video content
- **Transcripts**: Available for video CVs
- **Audio Descriptions**: For visual content
- **Volume Controls**: Always accessible

---

## 10. Performance Considerations

### Optimization Strategies
- **Lazy Loading**: Images and videos load on demand
- **Image Optimization**: WebP format, appropriate sizes
- **Video Optimization**: Adaptive bitrate, thumbnail previews
- **Code Splitting**: Load screens on demand
- **Caching**: Offline support for key content
- **Skeleton Screens**: Perceived performance

### Target Metrics
- **App Launch**: < 2 seconds
- **Screen Transitions**: < 300ms
- **List Scrolling**: 60fps
- **Video Load**: < 3 seconds (first frame)
- **API Responses**: < 1 second (target)

---

## 11. Platform-Specific Considerations

### iOS (iPhone)
- **Design Language**: Human Interface Guidelines
- **Navigation**: Native navigation patterns
- **Gestures**: System gestures (swipe back, etc.)
- **Safe Areas**: Notch and home indicator handling
- **Haptics**: Native haptic feedback
- **Share Sheet**: Native iOS share
- **App Store**: Screenshots, preview video

### Android
- **Design Language**: Material Design 3
- **Navigation**: Material navigation patterns
- **Gestures**: System navigation gestures
- **Back Button**: Handle system back button
- **Notch Handling**: Various screen sizes
- **Share Intent**: Native Android share
- **Play Store**: Screenshots, feature graphic

### Cross-Platform
- **Consistent Experience**: Core functionality identical
- **Platform Adaptations**: Respect platform conventions
- **Unified Backend**: Same API, same data
- **Design System**: Shared components, platform-specific implementations

---

## 12. Success Metrics & KPIs

### Job Seeker Metrics
- Profile completion rate
- Video CV creation rate
- Application submission rate
- Response time from employers
- Interview conversion rate
- User retention (30/60/90 days)

### Employer Metrics
- Job posting creation rate
- Application review time
- Candidate-to-hire conversion
- Time-to-fill positions
- Team collaboration usage
- Subscription retention

### Product Metrics
- Daily/Monthly Active Users
- Session duration
- Feature adoption rates
- Error rates
- App store ratings
- Net Promoter Score (NPS)

---

## Conclusion

This design document provides a comprehensive foundation for building a premium, AI-powered video CV and recruitment application. The focus on simplicity, elegance, and user experience—combined with modern design patterns and accessibility considerations—will create a product that stands out in the competitive recruitment technology market.

The video-first approach, supported by AI matching and seamless mobile experience, addresses key pain points for both job seekers and employers while maintaining the premium, Apple-level polish that users expect from modern applications.

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Design Phase

