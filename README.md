# Med4Saver

### Medicine expiry and refill reminder prototype

Med4Saver is a responsive, browser-based prototype for tracking medicine stock and expiry dates. The interface is currently branded **MediCare** and is organized as a static site that can be published with GitHub Pages.

## Features

- **Dashboard:** View medicine totals, low-stock items, upcoming expiries, and expired medicines.
- **Medicine list:** Add, edit, and delete medicine entries.
- **Dose tracking:** Record a dose to subtract one tablet from the selected medicine's remaining quantity. The updated quantity appears in the dashboard and medicine list.
- **Expiry status:** New or edited medicines are marked active, expiring soon, or expired based on their expiry date.
- **Notifications:** Switch between unread and read notifications and mark a notification as read.
- **Profile:** Update the display name shown in the app.
- **Dark mode:** Switch between light and dark themes.
- **Browser storage:** Medicine changes and the profile name are saved in the current browser using local storage.

## Application screenshots

The screenshots below show the main screens and example interactions. The displayed medicines and account are demo data.

### Login page

![MediCare login page](Images/Login%20Page.png)

The login screen introduces the MediCare medicine reminder and provides the demo credentials. Users can enter an email and password or open the signup screen.

### Light mode dashboard

![MediCare dashboard in light mode](Images/Light%20mode%20Dashboard.png)

The dashboard summarizes the number of medicines, low-stock items, medicines nearing expiry, and expired medicines. It also shows recent medicine details, the navigation menu, notification control, and theme toggle.

### Dark mode dashboard

![MediCare dashboard in dark mode](Images/Dark%20Mode%20Dashboard.png)

This screenshot shows the same dashboard in dark mode, including the medicine summary cards and recent medicine panel against the dark color theme.

### Medicine list

![Medicine list with stock and expiry information](Images/Medicine%20List%20Page.png)

Each medicine card displays its dosage, scheduled times, remaining quantity, expiry date, and status. The list provides controls to take a dose, edit a record, or delete it.

### Add medicine form

![Add medicine form](Images/Add%20Medicine%20Page%20.png)

The form collects a medicine name, dosage, quantity, expiry date, and one or more daily timing options: morning, afternoon, evening, or night.

### Notification history

![Notification panel showing unread medicine alerts](Images/Notifications%20History.png)

The notification panel groups alerts into unread and read tabs. Sample alerts cover an upcoming expiry, low stock, and an expired medicine; unread alerts can be marked as read.

### Dose confirmation

![Dashboard with a dose confirmation message](Images/Medicine%20Taken%20Notification.png)

This example shows the confirmation toast after recording a dose. The message includes the medicine's updated remaining quantity, which is reflected in its cards.

### Profile page

![MediCare profile page](Images/Profile%20Page.png)

The profile screen shows the demo user's account details, display-name field, password fields, and medicine statistics. In this prototype, the display name can be updated; password changes are not connected to a backend.

## Run locally

The app loads its JavaScript modules and HTML partials over HTTP. Opening `index.html` directly with a `file://` URL will prevent those files from loading.

From the project root, start any static HTTP server. For example, if Python is installed:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser. You can also use an editor extension such as Live Server.

## Demo login

Use these credentials to open the demo dashboard:

| Field | Value |
|---|---|
| Email | `demo@medicare.com` |
| Password | `password` |

The signup screen is a UI demo; it does not create a real account.

## Project structure

```text
Med4Saver/
|-- Images/                   # UI screenshots used in this README
|-- index.html                 # GitHub Pages entry point
|-- abc.html                   # Redirect for the original page URL
|-- assets/
|   |-- css/
|   |   `-- styles.css         # Custom styles and dark-mode rules
|   `-- js/
|       |-- main.js            # Loads page partials and starts the app
|       |-- auth.js            # Demo login and signup flow
|       |-- medicines.js       # Medicine list, dose, add, edit, and delete actions
|       |-- navigation.js      # Page navigation and dark mode
|       |-- notifications.js   # Notification panel and read state
|       |-- profile.js         # Profile display-name updates
|       `-- toast.js           # Success and error messages
`-- partials/
    |-- app-shell.html
    |-- login.html
    |-- signup.html
    `-- pages/
        |-- dashboard.html
        |-- medicines.html
        |-- add-medicine.html
        `-- profile.html
```

## Built with

- HTML and CSS
- Vanilla JavaScript ES modules
- Tailwind CSS, Font Awesome, and Inter loaded from CDNs

There is no build step or package installation required. The site needs an internet connection to load the CDN assets.

## Publish with GitHub Pages

This is a static site. Publish the repository root with GitHub Pages; the relative asset and partial paths support hosting under a repository subpath.

## Current scope

This repository contains a front-end prototype, not a production medicine-management service. Login is limited to the demo credentials above. Medicine and profile data stay in local storage on the current browser and do not sync to a server. Scheduled reminders, Google sign-in, database storage, and password changes are not connected. Use sample data only; do not rely on this prototype for treatment decisions or real medication reminders.

![]
