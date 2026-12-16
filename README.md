# MediCare

A responsive front-end demo for tracking medicine expiry dates and refill reminders.

## Run the demo

Serve the project folder with any static HTTP server, then open its local URL. The app loads its HTML partials and JavaScript modules with browser modules and same-origin fetch, so opening index.html directly as a file will not work.

Demo login:

- Email: demo@medicare.com
- Password: password

## Project structure

- index.html: GitHub Pages entry point
- abc.html: redirect retained for the original page URL
- assets/css/styles.css: app-specific and dark-mode styles
- assets/js/: authentication, navigation, notifications, medicine form, and startup modules
- partials/: login, signup, app shell, and individual app pages

Tailwind CSS, Font Awesome, and Inter are loaded from CDNs. The login and medicine form are front-end demos and do not save accounts or medicine data to a server.

## GitHub Pages

The project is static and has no build step. Publish the repository root with GitHub Pages; the relative asset and partial paths also work when the site is hosted under a repository subpath.
