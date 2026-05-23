# Audit Report

## Findings

After reviewing the target files (`ProductsPage.jsx`, `ProductDetailPage.jsx`, `CartPage.jsx`, and `ProfilePage.jsx`), we have observed the following architectural and maintainability issues related to data fetching:

- **Total `fetch()` calls:** 12
- **Total hardcoded `https://fakestoreapi.com` URLs:** 12
- **Total `localStorage.getItem('auth_token')` retrievals:** 5

## Inconsistent Error Handling

Error handling across the components is significantly fragmented:
- **`ProductsPage.jsx`**: Throws an `Error` manually if `!res.ok` on the products fetch, then catches and sets an error state. However, the categories fetch silently fails with `console.error` and completely lacks a `res.ok` check. The Cart POST request fails without informing the user beyond a generic cart message, and has no central handling for a `401 Unauthorized` state.
- **`ProductDetailPage.jsx`**: Checks specifically for `res.status === 404` and ignores all other `res.ok` or HTTP status checks. It relies on intrusive `alert()` calls on errors for cart additions and review submissions.
- **`CartPage.jsx`**: Uses a generic UI error message without any HTTP status check on its initial fetch. Additionally, it nests multiple fetches for cart products inside a `Promise.all` which makes tracking and debugging failures difficult.
- **`ProfilePage.jsx`**: Implements a manual check for `401` both by parsing error messages (`err.message.includes('401')`) and specifically checking `res.status === 401`. The latter prompts an explicit error state (`"Session expired. Please log in again."`).

## Why these problems break maintainability

1. **Scattered Hardcoded Configurations:** If the API base URL changes (e.g., to a production or staging environment), 12 disparate files/locations require manual updating. Without a single source of truth, configuration changes become error-prone.
2. **Duplicated Auth Logic:** Manually extracting tokens from `localStorage` in every authenticated request violates the DRY (Don't Repeat Yourself) principle. If the auth mechanism changes (e.g., using cookies instead of `localStorage` or changing the token key), all 5 locations would need to be rewritten.
3. **Inconsistent User Experience:** Because each component implements its own error handling, the user receives mixed signals when an error occurs. In some cases, the error is silent; in others, it is an intrusive `alert()`; and sometimes, it's a styled inline message. There is no unified way to respond to global errors (like a `401 Unauthorized`), leaving the application vulnerable to strange behaviors.
4. **Poor Readability & High Cognitive Load:** Nested promises and repetitive `fetch` boilerplate bloat component files. Developers looking to change UI logic must sift through complex data-fetching and error-catching mechanisms within the same files.

## Live Deployment URL
[To be added upon deployment]
