# Next.js Posts Dashboard

A responsive dashboard built with Next.js and Redux Toolkit to display, filter, and sort posts from DummyJSON.

##  Features
- **Client-side Filtering:** Fast filtering by tags and users.
- **Dynamic Sorting:** Sort posts by ID, Views, or Reactions.
- **Pagination:** Smooth navigation through large sets of data.
- **Post Details:** View comments and full post content in a separate page.

##  Setup Steps
1. Clone the repository: `git clone [Your-Repo-URL]`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

##  Architecture & State Approach
- **Redux Toolkit:** Used to manage global state for posts, comments, and users. This ensures data consistency across the Home page and Details page.
- **Component-Based:** Logic is separated into reusable components like `Postcard`, `PaginationControls`, and `SortControls`.

##  Tradeoffs
- **Client-side Processing:** Fetching 250 posts initially allows for instant filtering and sorting, improving user experience by eliminating loading states during interaction.

##  Future Improvements
- Implement RTK Query for better caching.
- Add comprehensive Unit Tests for filtering logic.
- Add "Add New Post" and "Delete Post" functionality.