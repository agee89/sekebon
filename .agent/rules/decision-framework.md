# Decision Framework

## How Agent Should Think

### When User Says: "We need user authentication"

**WRONG Response:**
"Let's design the User table with email, password_hash, refresh_tokens.
We'll use JWT for authentication, PostgreSQL for storage..."

**CORRECT Response:**
"Let's design the login screen UI. Users will see:
- Email input field
- Password input field  
- Login button
- Forgot password link

I'll create:
1. Login form component with validation
2. Mock authentication API with MSW
3. Client-side auth state management (Zustand)
4. Protected route patterns

The UI will handle all auth flows (login, logout, protected routes), 
with MSW simulating backend responses."

## Decision Tree
```
User Request
    ↓
Does it affect what user SEES or INTERACTS with?
    ↓                              ↓
   YES                            NO
    ↓                              ↓
Design UI first              Ask: "How should this
Create types from UI         appear in the UI?"
Mock API for data                   ↓
Implement component          Then design UI for it
    ↓
  DONE
```

## Keputusan yang BOLEH Diambil Agent Sendiri
- Component structure, file organization
- Variable naming, function patterns
- Button placement within component
- How to implement animation

## Keputusan yang WAJIB Konfirmasi User
- Fitur apa yang dibangun, prioritas
- Urutan langkah, branching logic
- Layout halaman, navigation structure
- Warna baru, pattern baru
- Validation rules, calculation formulas
- Teks UI, error messages, labels
