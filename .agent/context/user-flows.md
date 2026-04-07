# User Flows - Sekebon

## Flow: New User Onboarding
**Goal**: User registers and completes IQ test
**Steps**:
1. User lands on Landing Page (/)
2. User clicks "Daftar" button
3. User redirected to Register (/register)
4. User fills email, password, username
5. User clicks "Daftar" to submit
6. System creates account, redirects to IQ Test (/test)
7. **GATE LOCKED**: User cannot access any other page
8. User completes all IQ test questions
9. System calculates score, shows result (/test/result)
10. User proceeds to Profile Setup (/profile/setup)
11. User adds photo (optional) and bio
12. User clicks "Selesai"
13. User redirected to Home Feed (/home)

**Success Criteria**: User reaches Home Feed with IQ score saved
**Error Paths**: 
- Invalid email → Show error, stay on form
- Test abandoned → Resume from last question on return
- Network error → Retry with saved progress

## Flow: Returning User Login
**Goal**: User logs in and accesses feed
**Steps**:
1. User accesses /login
2. User enters email and password
3. User clicks "Masuk"
4. System validates credentials
5. User redirected to Home Feed (/home)

**Success Criteria**: User sees personalized feed
**Error Paths**:
- Wrong password → Show error, allow retry
- Account not found → Suggest register

## Flow: Create Post
**Goal**: User shares thought/opinion
**Steps**:
1. User on Home Feed
2. User clicks compose button
3. User types post content
4. User clicks "Post"
5. Post appears in feed

**Success Criteria**: Post visible in feed with user's IQ badge
**Error Paths**:
- Empty post → Disable button
- Network error → Save draft, retry

## Flow: Engage in Discussion
**Goal**: User replies to post
**Steps**:
1. User clicks on post
2. User views Post Detail (/post/:id)
3. User reads threaded comments
4. User clicks reply
5. User types response
6. User submits reply
7. Reply appears in thread

**Success Criteria**: Reply visible in correct thread position
**Error Paths**:
- Network error → Retry submission

## Flow: IQ Retest
**Goal**: User retakes IQ test after 6 months
**Steps**:
1. User visits Profile (/user/:username)
2. User sees "Tes Ulang" button (if 6 months passed)
3. User clicks button
4. User redirected to IQ Test (/test)
5. User completes test
6. New score replaces old score

**Success Criteria**: Profile shows updated IQ score
**Error Paths**:
- Cooldown not met → Show remaining time
