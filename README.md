
# Activity: Server and Client Components

## 1. Which of your files are Client Components, and why?

The project-search.tsx and favorite-button.tsx files are Client Components because they use useState and handle user interactions.

## 2. Why is your /projects page not a Client Component?

The /projects page is a Server Component because it gets the project data and displays the page on the server. It does not need client-side features.

## 3. How does the list get from the server page to the search box?

The server page imports the project list and passes it to ProjectSearch using props. The search box receives the list and filters the projects when the user types.
