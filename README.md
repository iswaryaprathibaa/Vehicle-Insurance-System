🚗 Vehicle Insurance System

A full-stack Vehicle Insurance Management System developed using **Spring Boot**, **React JS**, **MySQL**, and **JWT Authentication**.  
This system digitalizes the insurance process by allowing users to apply for vehicle insurance, receive quotations, make payments, activate policies, and raise claims online.


✨ Features

👤 User Module
- User Registration & Login
- JWT-Based Authentication
- Create Insurance Proposal
- View Proposal Status
- View Insurance Quotes
- Online Payment Module
- View Active Policies
- Policy Details Page
- Raise Insurance Claims
- View Claim Status
- Email Notifications

---

🛠️ Officer Module
- Officer Registration & Login
- View All Proposals
- Review Insurance Proposals
- Generate Insurance Quotes
- Activate Policies
- Manage User Claims
- Approve / Reject Claims

---

🏗️ Tech Stack

### Frontend
- React JS
- React Router DOM
- Ant Design
- React Toastify
- EmailJS

### Backend
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Data JPA
- Hibernate
- REST APIs

### Database
- MySQL

---

🔐 Authentication & Security

- JWT Authentication
- Role-Based Access Control
- Spring Security
- Password Encryption using BCrypt
- CORS Configuration


---

⚙️ Installation

1️⃣ Clone Repository


git clone https://github.com/iswaryaprathibaa/Vehicle-Insurance-System.git

2️⃣ Backend Setup

Navigate to backend folder:

cd VehicleInsuranceSystem-Backend

Update database credentials in:

```properties
application.properties
```

Run Spring Boot application.

---

3️⃣ Frontend Setup

Navigate to frontend folder:

cd frontend


Install dependencies:


npm install

Start React application:
npm start


---

🛢️ Database Configuration

Configure MySQL inside:

```properties
application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/vehicle_insurance
spring.datasource.username=root
spring.datasource.password=yourpassword
```

---

#📧 Email Integration

Email notifications are implemented using **EmailJS**.

Used for:
- Quote Generation Mail
- Policy Activation Mail

---

# 👥 Roles

| Role | Functionalities |
|------|----------------|
| USER | Proposal Creation, Payment, Claims |
| OFFICER | Quote Generation, Policy Activation, Claim Management |

---

📚 Concepts Used

- REST API Development
- JWT Authentication
- Spring Security
- React Hooks
- Fetch API
- Role-Based Authorization
- JPA Relationships
- Validation
- CORS Configuration

---

 👩‍💻 Author
 Iswarya Prathibaa

GitHub Repository:  
https://github.com/iswaryaprathibaa/Vehicle-Insurance-System
