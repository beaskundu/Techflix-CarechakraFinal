CareChakra

CareChakra is a role-based healthcare coordination platform designed to streamline the redistribution of medical resources such as medicines and supplies between hospitals, NGOs, pharmacies, and other stakeholders.

The system enables efficient tracking, sharing, and utilization of surplus medical inventory, reducing waste and improving accessibility.

Features
Role-based authentication (Hospital, NGO, Receiver, Pharmacy, Delivery)
Facility-based user registration and login
Dynamic UI based on selected role
Integration with Supabase for database and backend services
Inventory visibility and coordination (extensible)
Lightweight and deployable frontend (HTML, Tailwind, JS)
Tech Stack
Frontend: HTML, Tailwind CSS, JavaScript
Backend: Supabase (Database + API)
Deployment: Vercel
Project Structure
/project-root
│
├── login.html
├── supabaseClient.js
├── auth.js
├── host-dashboard.html
├── receiver-dashboard.html
├── ngo-dashboard.html
├── pharmacy-dashboard.html
├── delivery-dashboard.html
Setup Instructions
1. Clone the repository
git clone https://github.com/your-username/carechakra.git
cd carechakra
2. Configure Supabase

Update your Supabase credentials in:

supabaseClient.js
const SUPABASE_URL = "your-url";
const SUPABASE_KEY = "your-anon-key";
3. Database Tables

Create the following tables in Supabase:

users
id (uuid)
email (text)
password (text)
role (text)
hospital_name (text)
facilities
id (uuid)
name (text)
type (text) // hospital, clinic, pharmacy
4. Run Locally

You can open login.html directly in your browser or use a local server.

5. Deploy

Push the project to GitHub and import it into Vercel.

Ensure:

Public access is enabled
No authentication protection is active
Usage

Access the application using role-based routes:

/login.html?role=host
/login.html?role=ngo
/login.html?role=receiver
/login.html?role=pharmacy
/login.html?role=delivery

Each role will see a customized interface and workflow.

Notes
Passwords are stored in plain text for simplicity (not recommended for production)
Role validation is handled on the frontend
Supabase policies should be configured for production security
Future Improvements
Secure authentication (Supabase Auth)
Inventory tracking and expiry optimization
Real-time notifications
Role-based dashboards with analytics
API integration for logistics and delivery tracking
License

This project is for academic and prototype purposes.
