# Lab 10: Async JS & Fetch API — Promises, async/await, and the Fetch API

This directory contains complete React (Vite) solutions for all **Walkthrough Tasks** and **Practice Tasks** from Lab 10.

## Folder Structure

### Walkthrough Tasks (`walkthrough/`)
- **`walkthrough/task-1/` — Fetching and Displaying a List (`PostList.jsx`)**
  Fetches posts from `https://jsonplaceholder.typicode.com/posts` inside `useEffect` using `async/await`, slices the first 5 posts, and renders each post title in a list.
- **`walkthrough/task-2/` — Loading and Error States (`PostList.jsx`)**
  Extends `PostList` with `loading` and `error` states, `try/catch/finally` error handling (including `response.ok` checks), and early returns for loading and error UI.
- **`walkthrough/task-3/` — Fetching Details on Click (`PostList.jsx`)**
  Extends `PostList` with a `selectedPost` state and an async `loadPostDetail(id)` function triggered on item click to fetch and display the selected post's full body below the list.

### Practice Tasks (`practice/`)
- **`practice/task-1/` — User Directory (`UserDirectory.jsx`)**
  Fetches users from `https://jsonplaceholder.typicode.com/users` on mount and displays each user's name and email with loading and error state handling.
- **`practice/task-2/` — Search-as-you-fetch (`ProductSearch.jsx`)**
  Triggers an async fetch to `https://jsonplaceholder.typicode.com/photos?title=...` from the input's `onChange` handler and displays up to the first 10 matching photo titles.
- **`practice/task-3/` — Submitting a Form with POST (`NewPostForm.jsx`)**
  Submits a new post title via a `POST` request to `https://jsonplaceholder.typicode.com/posts` (using `event.preventDefault()`, JSON headers, and `JSON.stringify`) and displays a success message with the returned post `id`.

## How to Run Any Task

Navigate into any task directory (for example, `walkthrough/task-1` or `practice/task-1`) and run:

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite in your browser.
