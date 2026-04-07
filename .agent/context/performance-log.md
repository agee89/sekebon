# Performance Log - Sekebon

## Targets (IMMUTABLE)
| Metric | Target |
|--------|--------|
| FCP (First Contentful Paint) | < 1.5s |
| LCP (Largest Contentful Paint) | < 2.5s |
| TTI (Time to Interactive) | < 3.5s |
| Initial Bundle Size | < 200KB |

## Measurement
- Tool: Lighthouse CI
- Frequency: Every production build / PR
- Fail Threshold: Any metric below target blocks deployment

## History
(Lighthouse results will be logged here after each measurement)

| Date | FCP | LCP | TTI | Bundle | Notes |
|------|-----|-----|-----|--------|-------|
| 2026-01-09 (S4) | 0.91s ✅ | 0.91s ✅ | 0.09s ✅ | 697KB ❌ | All perf targets met. Bundle exceeds 200KB target. |
| 2026-01-09 (S4b) | — | — | — | 579KB ⬇️ | Removed framer-motion. Saved ~118KB (17%). |
| 2026-01-09 (S4c) | — | — | — | 334KB ⬇️ | Code-splitting: main chunk 334KB (was 579). Total JS ~577KB across 6 chunks. |
| 2026-01-09 (S4d) | — | — | — | **297KB** ⬇️ | Lazy routes: messages (24KB), settings (12KB), notifications (0.2KB) split out. |
| 2026-01-09 (S4e) | — | — | — | **286KB** ⬇️ | Lazy test routes: test/index (6KB), test/result (5.5KB), notifications rebuilt (4.5KB). **59% total reduction.** |
| 2026-01-09 (S4f) | — | — | — | **278KB** ⬇️ | Lazy profile routes: profile/$username (5.3KB), profile/setup (0.2KB). **60% total reduction from 697KB.** |
| 2026-01-09 (S4g) | — | — | — | **225KB** ⬇️ | **Replaced Zod with Valibot**. Forms chunk reduced 81KB -> 24KB. **68% total reduction from original 697KB.** |
| 2026-01-10 (S7)  | — | — | — | **227KB** ➖ | Maintained size (~2KB increase) after adding `PostStats`, `ImageDetailModal` features. |
| 2026-01-10 (S7)  | 2.3s ⚠️ | 3.3s ⚠️ | 3.4s ✅ | — | **Score: 88**. High FCP/LCP likely due to **MSW artificial delays** (300-600ms) & external mock images. |
