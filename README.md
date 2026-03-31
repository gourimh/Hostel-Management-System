# HostelHub - Smart Hostel Management System

Welcome to **HostelHub**, a comprehensive, modern SaaS application designed to streamline the operations of university and college hostels. 

This platform was developed because managing hostel allocations, student complaints, and fee payments traditionally involves significant paperwork and fractured communication. HostelHub brings everything into a single, cohesive dashboard with role-based access tailored specifically for Students, Wardens, and Administrators.

## 🚀 Tech Stack

The project utilizes a modern frontend stack to ensure the application is fast, responsive, and easily maintainable:
- **React.js** (v18)
- **Tailwind CSS** (v3) for rapid, bespoke styling
- **React Router** (v6) for seamless client-side navigation
- **Lucide React** for beautiful, consistent iconography
- **Context API** for global state management and authentication routing

## ✨ Core Features & Roles

The system is built on a strict role-based architecture. Depending on the authenticated user, the interface adapts to their specific responsibilities.

### 👨‍🎓 Student Portal
Designed to provide students with complete autonomy over their stay:
- **Interactive Dashboard**: Quick glance at room status, recent payments, and pending complaints.
- **Room Management**: View current room details, amenities, and roommate contact info.
- **Workflows**: Digitized processes to **Apply for a Hostel** and submit **Vacate Requests** with structured, multi-step forms.
- **Payments**: Track fee history and view transaction statuses.
- **Ticketing System**: File maintenance or discipline complaints and track their resolution status in real-time.

### 👮 Warden Portal
Built to help wardens manage day-to-day operations effortlessly:
- **Operational Dashboard**: Real-time metrics on total students, occupied rooms, and pending maintenance tasks.
- **Application Processing**: Review, approve, or reject incoming student hostel applications.
- **Room Allocation**: An intuitive interface to assign approved students to specific rooms and blocks.
- **Complaint Management**: Triaging and resolving issues raised by students.
- **Maintenance Tracking**: Log facility issues and schedule repairs.

### ⚙️ Administrator Portal
The top-level overview for institution management:
- **Executive Dashboard**: High-level analytics, revenue tracking, and global occupancy rates.
- **Student Directory**: A complete, searchable database of all registered students.
- **Room Inventory**: Manage all hostel blocks, add new rooms, and configure capacities.
- **Financial Overview**: Monitor all incoming payments, outstanding dues, and generate financial reports.

## 🎨 Design System & UI/UX

A strong emphasis was placed on the UI/UX to ensure a premium product feel:
- **Custom Component Library**: Reusable, accessible components built from scratch, including `Card`, `Modal`, `Toast`, `Badge`, and `Table` elements.
- **Form Architecture**: Consistent form layouts with floating icons, focus-rings, and unified error handling via a customized `FormInputs` module.
- **Animations**: Highly subtle entrance animations (`animate-slideUp`) and interactive feedback (button scaling, skeleton loaders) to make the app feel responsive.
- **Color Palette**: A bespoke **Indigo, Slate, and Emerald** palette that feels modern and trustworthy.

## 📂 Project Structure

A quick overview of the codebase organization:
```text
src/
├── components/       # Reusable UI elements (Buttons, Layouts, Tables, Modals)
├── hooks/            # Custom React hooks (e.g., useAuth)
├── pages/            # Page-level components organized by role
│   ├── AdminPages/   # Admin specific views
│   ├── StudentPages/ # Student specific flows
│   └── WardenPages/  # Warden specific operations
├── services/         # API integration layer (currently using mocked delays)
├── index.css         # Global Tailwind directives and custom component layers
└── tailwind.config.js # Design system tokens (colors, animations)
```

## 🛠️ Getting Started Locally

To run this project locally, follow these steps:

1. **Clone the repository** (or download the source code)
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm start
   ```
4. **Access the App**: Open [http://localhost:3000](http://localhost:3000) in your browser.

### 🧪 Test Accounts
The login page is pre-configured with a Quick Test Accounts section, but the following credentials can also be used manually:
- **Student**: `student@demo.com` / `password123`
- **Warden**: `warden@demo.com` / `password123`
- **Admin**: `admin@demo.com` / `password123`

## 🔮 Future Roadmap

While the frontend architecture is highly robust, planned future enhancements include:
1. **Backend Integration**: Replace the `services/api.js` mock layer with real endpoints (Node.js/Express, Python/Django, or Spring Boot).
2. **Payment Gateway**: Integrate Stripe or Razorpay for actual fee processing.
3. **Export Functionality**: Add CSV/PDF exports to the Admin Reports section.

