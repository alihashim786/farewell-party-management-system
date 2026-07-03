<div align="center">
  <img src="social_preview_banner.png" alt="Farewell Party Management System Banner" width="100%">
  
  <br>
  <h1>🎉 Farewell Party Management System</h1>
  <p>
    <strong>A comprehensive, role-based platform designed to simplify the organization and execution of farewell events.</strong>
  </p>

  <!-- Badges -->
  <p>
    <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
    <img src="https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  </p>
</div>

<hr>

## 📖 Overview

The **Farewell Party Management System** is an end-to-end event planning application tailored for university environments. It empowers junior students to seamlessly organize memorable farewell events for their senior counterparts. The system covers all aspects of event coordination, from attendee registration and menu selection to performance planning and task allocation.

Built as a core project for the **Database Systems** course, it features a robust relational database schema handling concurrent user interactions, robust form validations, and role-based access control.

---

## ✨ Key Features

- 🔐 **Secure Authentication:** Role-based login and registration for Students, Teachers, and Event Managers.
- 📋 **Menu Suggestions & Voting:** Empowers attendees to suggest dinner items and vote on the final menu, constrained by budget allocations.
- 🎤 **Performance Organization:** Allows students to propose stage performances and facilitates the scheduling and rehearsal tracking for organizers.
- 🤝 **Task Delegation:** A central dashboard for assigning tasks (decorations, venue setup, etc.) to student volunteers and tracking their progress.
- 💰 **Budget Tracking:** Monitors expenses across different categories (catering, venue, decorations) to prevent overspending.
- 🎟️ **Attendee Management:** Tracks RSVPs for students, faculty, and accompanying family members.

---

## 🛠️ Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Frontend:** HTML5, CSS3, JavaScript
- **Additional Libraries:** `body-parser` (parsing request bodies), `validator` (backend input validation)

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MySQL](https://www.mysql.com/) server

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/alihashim786/farewell-party-management-system.git
   cd farewell-party-management-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Database Setup:**
   - Open your MySQL command line or GUI (like MySQL Workbench).
   - Execute the SQL script provided in `database.sql` to generate the schema:
     ```bash
     mysql -u root -p < database.sql
     ```
   - Update the database credentials in `server.js` (Lines 9-14) to match your local setup:
     ```javascript
     const connection = mysql.createConnection({
       host: 'localhost',
       user: 'root',
       password: 'YourPasswordHere',
       database: 'project'
     });
     ```

4. **Run the Application:**
   ```bash
   npm start
   ```

5. **Access the App:**
   Open your browser and navigate to `http://localhost:8000`.

---

## 🗄️ Database Schema (ERD)

The relational schema efficiently handles the interconnected entities required for event management:
- **Student/User:** Stores credentials, personal details, and roles.
- **Task:** Tracks assigned tasks, linking Managers and Team Members via foreign keys.
- *(More tables like Menu, Performances, and Budgets are expanded based on the full scope).*

---

## 👨‍💻 About the Developer

<p align="center">
  <b>Muhammad Ali Hashim</b><br>
  <i>BS Artificial Intelligence | FAST-NUCES, Islamabad</i>
</p>

I am an Agentic AI Engineer specializing in multi-agent LLM systems, Generative AI, and RAG pipelines. I thrive on building scalable, production-ready applications that merge backend engineering with cutting-edge AI.

<div align="center">
  
  [![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alihashimraza)
  [![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/alihashim786)
  [![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://takhleeqx-live.vercel.app/)
  [![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:muhammadalihashim514@gmail.com)
  
</div>

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the project, please follow these steps:
1. Fork the repository.
2. Create a new branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

If you find any bugs or have feature requests, please open an issue!

---

<div align="center">
  <p>Made with ❤️ by Muhammad Ali Hashim.</p>
</div>
