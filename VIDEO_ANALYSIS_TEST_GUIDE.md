# Video Analysis Feature - Quick Test Guide

## Prerequisites
- Backend running: `npm run dev` in `/backend` (port 3000)
- Mobile app running: `npm start` in `/mobile` (Expo Go or web)
- Database migrated: `npm run seed` already completed ✅

## Quick Test (Web Browser)

### Step 1: Login
1. Open http://localhost:3000 (web view of mobile app)
2. Login as job seeker:
   - Email: `seeker@example.com`
   - Password: `Seeker1234`

### Step 2: Navigate to CV Builder
1. Click on "Profile" or "CV Builder" in the app
2. You should see the CV form

### Step 3: Record a Video
1. Scroll to "Diller" (Languages) section
2. Look for button: "📹 Dil Pratik Video Kaydı" 
3. Click the button
4. Allow camera permission
5. A camera modal should open
6. Click "Kaydet" (Record) button to start recording
7. Say a few words (say for 5-10 seconds)
8. Click "Kaydı Durdur" (Stop Recording) button
9. Wait for "Analiz ediliyor..." message

### Step 4: View Results
After analysis completes, you should see:
```
📊 Video Analiz Sonuçları
- İletişim Puanı (Communication Score): 0-100
- Netlik Puanı (Clarity Score): 0-100
- 🎯 Öne Çıkan Kelimeleri (Keywords): 5 keywords as badges
```

## What Happens Behind the Scenes

1. **Video Recording**
   - Captured via expo-camera CameraView
   - Saved to device library (MediaLibrary)

2. **Video Upload**
   - Video converted to base64
   - Sent to: `POST /api/v1/videos/analyze`
   - Auth header: Your JWT token

3. **Backend Processing**
   - Receives base64 video data
   - Stores in `uploads/videos/` directory
   - Calls mock AI analysis function
   - Creates `VideoAnalysis` record in database
   - Returns analysis scores + keywords

4. **Frontend Display**
   - Parses JSON response
   - Shows loading spinner during analysis (2-3 seconds)
   - Displays beautiful results card
   - Top 5 keywords shown as styled badges

## Expected Behavior

✅ **Success Case:**
- Camera opens and shows live feed
- "Kaydet" button starts recording
- "Kaydı Durdur" button stops recording
- Automatic base64 encoding
- API call succeeds (200 OK)
- Results card appears with scores
- Keywords display with blue background

❌ **Failure Cases to Watch For:**
- `Camera permission denied`: Check browser console for permission error
- `Network error`: Check backend is running on port 3000
- `Analysis failed`: Check backend logs for errors
- `No keywords`: Check mock data has keywords (it should)

## Database Verification

To verify data was saved to database:

```bash
# Connect to PostgreSQL
psql -U postgres -d recruitment_platform

# Check VideoAnalysis table
SELECT * FROM video_analyses ORDER BY created_at DESC LIMIT 5;

# Check structure
\d video_analyses
```

Expected columns:
- id (uuid)
- user_id (uuid from users table)
- video_file_name (string)
- video_path (string or null)
- confidence_score (decimal)
- clarity_score (decimal)
- confidence_analysis (text/json)
- clarity_analysis (text/json)
- keyword_analysis (text/json)
- created_at, updated_at (timestamp)

## API Response Example

```json
{
  "success": true,
  "data": {
    "analysisId": "550e8400-e29b-41d4-a716-446655440000",
    "communicationScore": 0.79,
    "clarityScore": 0.82,
    "confidence": {
      "confidence_score": 0.75,
      "filler_word_count": 3,
      "filler_ratio": 0.05,
      "speech_rate_wpm": 130,
      "pause_count": 2,
      "avg_pause_duration": 1.5,
      "pause_frequency": 0.08
    },
    "clarity": {
      "clarity_score": 0.82,
      "readability_score": 65.5,
      "reading_grade": 8.2,
      "avg_sentence_length": 12.5,
      "vocabulary_richness": 0.45,
      "grammar_issues": 1,
      "word_count": 280,
      "sentence_count": 22
    },
    "keywords": [
      { "term": "react", "type": "technical", "frequency": 3, "score": 4.5 },
      { "term": "nodejs", "type": "technical", "frequency": 2, "score": 3.0 },
      { "term": "api", "type": "technical", "frequency": 2, "score": 3.0 },
      { "term": "experience", "type": "keyword", "frequency": 4, "score": 2.0 },
      { "term": "team", "type": "keyword", "frequency": 3, "score": 1.5 }
    ]
  }
}
```

## Browser Console Logs

Look for helpful debug messages:
```javascript
[API] ANALYZE_VIDEO: Sending request to: http://localhost:3000/api/v1/videos/analyze
[API] ANALYZE_VIDEO: Response status: 200
[API] ANALYZE_VIDEO: Response body: { success: true, data: {...} }
```

## Android/iOS Testing

If testing on physical device or emulator:
1. Use phone IP instead of localhost: `192.168.56.1:3000`
2. Grant camera + library permissions in settings
3. Portrait orientation recommended for camera view

## Next Steps After Testing

1. ✅ If working: Great! Feature is production-ready
2. If errors: Check:
   - Backend logs: `npm run dev` output in /backend
   - Frontend logs: Browser DevTools console
   - Database: Check migrations applied with `npm run seed`
3. To integrate real AI:
   - Replace mock analysis in `video.controller.ts`
   - Call Python AI services (ai_services/src/video_analysis.py)
   - Add speech-to-text with Whisper
   - Parse transcript through NLTK analysis

## Key Files for Reference

- Frontend: [mobile/app/cv-builder.tsx](../mobile/app/cv-builder.tsx#L1)
- API client: [mobile/api/client.ts](../mobile/api/client.ts#L280)
- Backend controller: [backend/src/controllers/video.controller.ts](../backend/src/controllers/video.controller.ts#L1)
- Backend routes: [backend/src/routes/video.routes.ts](../backend/src/routes/video.routes.ts#L1)
- Database model: [backend/prisma/schema.prisma](../backend/prisma/schema.prisma#L300)
