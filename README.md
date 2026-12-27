# Palak Tonke | Data Analyst & Data Scientist Portfolio

A responsive portfolio website for **Palak Tonke**, built with HTML, CSS, JavaScript and Supabase. The site includes project categories, live demos, resume links, contact information and a private admin workspace.\n\n**Live website:** https://palak-tonke-portfolio.vercel.app/  \n**Admin login:** https://palak-tonke-portfolio.vercel.app/admin.html

## Portfolio features

- Cloud-white, blue-accented responsive design
- About, education, skills, projects and contact sections
- Separate filters for **All Projects**, **Live Projects** and **Dashboards**
- Supabase-powered project and website settings content
- Private admin login at /admin.html
- Add, edit, publish, hide and delete projects
- Upload project images to Supabase Storage
- Edit About text, contact links, resume URL, availability and stats

## Tech stack

- HTML5, CSS3, JavaScript
- Supabase Auth, Postgres, Row Level Security and Storage
- Vercel deployment

## Supabase setup

The portfolio database is connected to the Supabase project palak-portfolio-db.

- Tables: portfolio_projects, portfolio_settings
- Storage bucket: portfolio-assets
- RLS restricts project and settings writes to the authorized admin email palaktonke06@gmail.com.
- Public visitors can read published projects and public website settings.
- The browser uses only the Supabase publishable/anon key. Never add a Supabase service-role or secret key to client-side files.

The database schema and initial portfolio content have already been created for this project.

## First-time admin account setup

1. Open the Supabase project dashboard.
2. Go to **Authentication → Users → Add user**.
3. Create the user with the authorized email palaktonke06@gmail.com and a new strong password that only you know.
4. Go to **Authentication → Settings** and disable public sign-ups. The admin page intentionally has no sign-up form.
5. Open the deployed site's /admin.html route and sign in with that account.
6. Use **Projects** to add, edit, publish, hide or delete entries. Use **Website details** to update your public About and contact details.

If the admin user already exists, do not create a duplicate. Use the password reset flow in Supabase if needed.

## Local preview

This is a static website. You can preview it with VS Code Live Server or any static file server. The Supabase client configuration is in script.js and admin.js; only public project URL and publishable key are present there.

## Repository

[GitHub repository](https://github.com/palaktonke06-a11y/PalakPorfolio)

## Contact

- Email: palaktonke06@gmail.com
- GitHub: [palaktonke06-a11y](https://github.com/palaktonke06-a11y)
