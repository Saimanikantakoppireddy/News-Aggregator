# HackerNews Aggregator

A fully optimized React application that fetches top stories from HackerNews, built with performance in mind.

## Branches Explained

### `slow-version` approach
This branch contains an intentionally unoptimized version of the application:
- Fetching: 500 items via slow N+1 sequential loop.
- Rendering: Loads all 500 items in a massive scrollable list at once with expensive computation blocks.
- Images: Large hero image without sizing or optimizations causing CLS/LCP delays.
- Bundling: Monolithic build containing entire `lodash` library and full components upfront.

### `main` approach (Optimized)
This branch resolves all intentional bottlenecks:
- Fetching: Concurrent fetching using `Promise.all`.
- Rendering: DOM virtualization implemented using `@tanstack/react-virtual` rendering only ~15 items, `React.memo`, `useMemo` utilized.
- Images: Webp formatted hero image using explicit `width`, `height`, `srcSet`, and `sizes`.
- Bundling: Cherry-picked `lodash/sortBy` imports and `React.lazy` component dynamic chunking setup.

## Setup Instructions

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Run the development server locally:
   ```bash
   npm run dev
   ```
3. To view production optimizations:
   ```bash
   npm run build
   npm run preview
   ```

## Docker Steps

The application includes an optimized multistage node-20 `Dockerfile` to build and serve the production app.

1. Ensure `.env` is set (copy from `.env.example`).
2. Build and run using Docker Compose:
   ```bash
   docker-compose up --build -d
   ```
3. Access the application at `http://localhost:3000`.

To remove the containers:
```bash
docker-compose down
```
