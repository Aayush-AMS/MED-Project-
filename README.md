# 💊 MedSaver

### Your medicines, your schedule, your health.

MedSaver is a medicine management web application built to make everyday medication tracking easier.

We often forget when to take medicines, overlook refill dates or realise that a medicine has expired only when we need it. MedSaver aims to solve these everyday problems through a simple platform where users can manage their medicines, track expiry dates and stay updated with timely reminders.

The idea is simple: make medicine management a little easier and more organised.

## 🚀 What can you do with MedSaver?

- **Manage Medicines:** Add, edit and delete medicine records with details such as name, dosage, quantity, timing and expiry date.
- **Track Expiry Dates:** Know which medicines are active, expiring soon or already expired.
- **Never Miss a Dose:** Use the Take Dose option to update your remaining medicine quantity.
- **Refill Reminders:** Get notified when your medicine stock is running low.
- **Smart Notifications:** Receive medicine-related alerts and manage them using the Mark as Read option.
- **Search & Sort:** Quickly find medicines and organise them by name, expiry date or quantity.
- **Medicine Calendar:** View your medicine schedule through monthly and weekly calendar views.
- **Personal Dashboard:** Get a quick overview of your medicines and their current status.
- **User Profile:** Manage your account information and view your personal medicine statistics.
- **Google Sign-In:** Sign in conveniently using your Google account.
- **Dark Mode:** Switch between light and dark themes based on your preference.

## 🛠️ Built With

Here are the technologies used to develop MedSaver:

| Technology | Usage |
|---|---|
| Java | Main programming language |
| Spring Boot | Backend development |
| Spring Security | Authentication and security |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| Thymeleaf | Frontend rendering |
| HTML & CSS | User interface |
| MySQL | Database |
| Maven | Project management |
| Google OAuth2 | Google authentication |

## 📸 Application Preview

Screenshots of the application will be added here.

- Dashboard
- Medicine Management
- Notifications
- Calendar
- User Profile
- Dark Mode

## ⚙️ Getting Started

Want to run MedSaver on your local machine? Follow these steps.

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/Medsaver.git
```

**2. Open the project**

```bash
cd Medsaver
```

**3. Create a MySQL database**

```sql
CREATE DATABASE medsaver;
```

**4. Configure your database**

Update the database credentials in `application.properties`.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/medsaver
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

**5. Run the application**

```bash
mvn spring-boot:run
```

**6. Open in your browser**

```text
http://localhost:8080
```

Make sure Java, Maven and MySQL are installed before running the project. Google Sign-In also requires valid OAuth credentials.

## 🎯 Why MedSaver?

MedSaver started with a simple thought: managing medicines shouldn't be difficult.

Instead of keeping track of medicine quantities, expiry dates and schedules manually, users can manage everything in one place.

The goal is to build something practical that can make a small but meaningful difference in people's everyday lives.

## 🔮 What's Next?

Some improvements that could make MedSaver even better:

- Barcode scanning for medicines.
- Email and SMS reminders.
- Medicine consumption history.
- Refill assistance.
- Mobile application support.

## 👨‍💻 About the Project

**Project:** MedSaver  
**Category:** Healthcare Technology  
**Type:** Web Application  
**Language:** Java  
**Framework:** Spring Boot  
**Database:** MySQL  

Built with the intention of making everyday medicine management simpler and more accessible.

---

⭐ If you find this project useful or interesting, feel free to star the repository!

**MedSaver – A simpler way to stay on top of your medicines.**