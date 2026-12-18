# SKOOL — School Management Demo

A front-end prototype for one primary/secondary school. It uses mock data only.

## Demo sign-in
All accounts use the shared demo password: `Skool123!`

| Email | Opens |
|---|---|
| Admin@gmail.com | Admin dashboard |
| Teacher@gmail.com | Teacher dashboard |
| Student@gmail.com | Student dashboard |
| Parent@gmail.com | Parent dashboard |

Email matching is case-insensitive. Only these four demo emails are accepted.

## Run the project
1. Extract the `SKOOL` folder.
2. Open the folder in VS Code.
3. Install/use the **Live Server** extension.
4. Right-click `joint/index.html` and choose **Open with Live Server**.
5. Sign in with one of the demo accounts above.

You can also open `html/login.html` with Live Server to use the separate login page. The individual role pages are in `html/`.

## Folder guide
- `css/` — shared design system and role-specific styles
- `html/` — separate login and role dashboard pages
- `js/` — mock data, shared application logic, login and role modules
- `joint/` — unified app entry point that combines the components

## Important
This is a browser-only demonstration. Authentication is simulated in JavaScript and is **not secure**. Do not use real passwords or real student information. There is no backend or database.

No school-fee/payment module is included.
