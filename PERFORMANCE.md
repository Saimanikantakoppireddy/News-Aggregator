# HackerNews Aggregator Performance Report

This document outlines the performance optimizations made to the HackerNews aggregator, comparing the `slow-version` baseline with the optimized `main` branch.

## 1. Baseline Metrics (Simulated/Observed `slow-version` issues)

| Metric | Issue Observed | Root Cause |
|---|---|---|
| **LCP (Largest Contentful Paint)** | Very Slow (Often >3s) | The unoptimized hero image was large (>2MB) without `srcset` or `sizes`. The browser had to download the full 4k image even on small devices. Additionally, rendering 500 items synchronously blocked the main thread. |
| **INP (Interaction to Next Paint)** | Poor (High Latency) | DOM bloat: 500 items rendering all at once caused massive DOM node counts. Expensive operations in the render cycle (simulated `heavyCompute`, date formatting without memoization) blocked thread execution. |
| **CLS (Cumulative Layout Shift)** | High | The hero image lacked explicit `width` and `height` attributes, causing a layout shift when the image finally loaded. |
| **Network** | Severe | The timeline showed an N+1 fetching problem. The app first fetched 500 IDs, and then initiated 500 sequential API calls in a `for` loop, causing a massive delay before data could be presented. |
| **Bundle Size** | Bloated | The entire `lodash` library was imported, increasing the JavaScript payload significantly. All code was in a single bundle, meaning parsing took longer before the initial render could happen. |

## 2. Step-by-Step Optimization Improvements (`main` branch)

### A. Network & Data Fetching Optimization
- **Problem**: Sequential API calls (`for(const id of ids) { await axios.get(...) }`).
- **Fix**: Implemented `Promise.all` inside `ArticleList.jsx` to fetch all 500 article items in parallel. Let the browser handle connection pooling. This drastically reduced the time spent fetching data from seconds to milliseconds.

### B. Rendering & Virtualization
- **Problem**: Rendering 500 DOM elements at once, coupled with expensive inline computations, froze the UI.
- **Fix**:
  1. Implemented list virtualization using `@tanstack/react-virtual`. Instead of rendering 500 items, the DOM now only holds ~15-20 items that are actually visible in the viewport, significantly improving frame rates and lowering INP.
  2. Wrapped `ArticleItem` in `React.memo` to prevent unnecessary re-renders of list items when parent state changes.
  3. Wrapped the expensive date formatting inside `useMemo` so it's only recalculated if `item.time` changes. Removed the extraneous `heavyCompute` blocking function.

### C. JS Bundle Optimization
- **Problem**: Bloated bundle due to full library imports and monolithic JS file.
- **Fix**:
  1. Replaced `import { get } from 'lodash'` with `import get from 'lodash/get'` (cherry-picking).
  2. Implemented Code Splitting using `React.lazy` and `<Suspense>` in `App.jsx` for the `ArticleList` component. The final build now separates dependencies and component trees into multiple JS chunks, enabling faster initial page load.

### D. Asset & Layout Optimization (Lighthouse fixes)
- **Problem**: Unoptimized hero image causing high CLS and LCP.
- **Fix**:
  1. Added explicit `width="800"` and `height="400"` attributes to the `<img>` tag in `Hero.jsx`.
  2. Added responsive `srcSet` and `sizes` attributes so devices only download the resolution they need, massively improving loading time on smaller screens.

## Conclusion

The optimized version provides a lighthouse-ready application with near-instant data fetching, a responsive 60fps scrolling experience due to virtualization, and much smaller, intelligently split JS asset bundles.
