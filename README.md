# Studybase Pro - Education ERP/LMS/CRM Platform

A comprehensive, integrated platform combining Enterprise Resource Planning (ERP), Learning Management System (LMS), and Customer Relationship Management (CRM) specifically designed for educational institutions.

## Platform Overview

Studybase Pro unifies the entire educational ecosystem with three core pillars:

### 1. Operational ERP (The "Nervous System")
- **Financial Hub**: Fee management, payment gateways (Razorpay, PayU), KPI dashboards
- **Operations Dashboard**: GPS-based transport tracking with parent alerts, biometric attendance
- **Inventory Management**: Asset tracking, vendor management, purchase orders
- **Student E-Wallet & eNACH**: Digital wallets with automated recurring payment support

### 2. Advanced LMS (The "Learning Hub")
- **Course Management**: Create, organize, and manage academic courses
- **Study Materials**: Upload PDFs, videos, presentations with download tracking
- **Assignments & Assessments**: Automated submission tracking and grading
- **AI Educator Tools**: ChatGPT for lesson planning, exam evaluation, report card generation
- **Timetable Substitution Manager**: Automated teacher replacement when absent

### 3. Admission CRM (The "Growth Engine")
- **Lead Pipeline**: Kanban-style management of prospective students
- **QR Code Tracking**: Physical media (hoardings, print) linked to digital forms
- **Lead Sources Analytics**: Track conversion rates by source
- **Automated Engagement**: Immediate follow-up messages and CRM automation

### 4. Marketplace & Integrations
- Third-party integration slots for content providers (Vedantu, Unacademy)
- Fee financing options (GrayQuest, Jodo)
- VR/AR learning tools (MetabookXR)
- Developer program for custom integrations

## Key Features

### Role-Based Access Control (RBAC)
- **Admin**: Full system control, analytics, multi-campus management
- **Teachers**: Course management, grading, attendance, timetable
- **Students**: Assignment submission, grade checking, course materials
- **Parents**: Child progress tracking, fee status, announcements
- **Finance Officers**: Fee tracking, payment gateway management, reports
- **Employees**: Student records, inquiry processing, campus operations

### Technology Stack
- **Frontend**: React 19, Next.js 16, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Data Visualization**: Recharts for analytics
- **Icons**: Lucide React
- **State Management**: React Context API

### Mock Data Structure
Complete mock data for testing all modules:
- 50+ predefined users across all roles
- Financial transactions and fee records
- Course and assignment data
- Lead pipeline with multi-stage tracking
- Campus news and announcements
- Real-time GPS tracking coordinates
- Biometric attendance logs
- Inventory and vendor information

## Getting Started

### Installation
```bash
npm install
# or
pnpm install
```

### Development Server
```bash
npm run dev
# or
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials
- **Default Login**: Auto-logged in as Admin
- **Switch Roles**: Use the profile dropdown to switch between different user roles
- All features are fully interactive with mock data

## Module Structure

### Dashboard (`/dashboard`)
- Role-specific dashboard views
- Quick stats and KPIs
- Notification center
- Recent activities

### ERP Modules (`/erp`)
- **Finance** (`/erp/finance`): Fee collection, payment gateways, financial reports
- **Operations** (`/erp/operations`): Transport GPS tracking, biometric attendance, leave management
- **Inventory** (`/erp/inventory`): Asset tracking, vendor management, purchase orders

### LMS Modules (`/lms`)
- **Courses** (`/lms/courses`): Course catalog, study materials, assignments
- Study Materials and Resources
- Assessment and Grading
- AI Tools (ready for integration)

### CRM & Campus (`/crm` & `/campus`)
- **Leads** (`/crm/leads`): Lead pipeline, QR tracking, source analysis
- **News** (`/campus/news`): Campus announcements and events
- **Directory** (`/campus/directory`): Student and faculty profiles

### Additional Pages
- **Landing Page** (`/`): Marketing and feature overview
- **Pricing** (`/pricing`): 3-tier pricing plans with feature comparison
- **Marketplace** (`/marketplace`): Third-party integrations showcase
- **Profile** (`/profile`): User settings and preferences

## Authentication & Authorization

The platform uses React Context for RBAC:
- Mock authentication system with 6 user roles
- Easy role switching for testing different features
- Each role has customized UI and accessible features
- Row-level security concepts implemented in data views

## Responsive Design

- Mobile-first approach
- Fully responsive across devices
- Tablet and desktop optimized layouts
- Touch-friendly navigation and buttons
- Dark mode support via Tailwind

## File Organization

```
/app
  ├── page.tsx                 # Landing page
  ├── dashboard/              # Main dashboard
  ├── erp/                    # ERP modules
  │   ├── finance/
  │   ├── operations/
  │   └── inventory/
  ├── lms/                    # Learning management
  │   └── courses/
  ├── crm/                    # Customer relations
  │   └── leads/
  ├── campus/                 # Campus management
  │   ├── news/
  │   └── directory/
  ├── pricing/                # Pricing page
  ├── marketplace/            # Integrations
  └── profile/                # User profile
/components
  ├── dashboard-layout.tsx    # Main layout wrapper
  └── ui/                     # shadcn/ui components
/lib
  ├── auth-context.tsx        # RBAC & authentication
  └── mock-data.ts            # All test data
```

## Key Components

- **DashboardLayout**: Main wrapper with navigation, sidebar, and header
- **Card Components**: Reusable card layouts from shadcn/ui
- **Charts**: Recharts integration for analytics
- **Navigation**: Role-based menu with collapsible submenus
- **Forms**: Pre-built form layouts and inputs

## Customization Guide

### Adding New Courses
Edit `/lib/mock-data.ts` → `mockCourses` array

### Modifying User Roles
Edit `/lib/auth-context.tsx` → `mockUsers` object

### Changing Colors
Edit `/app/globals.css` → CSS custom properties (--primary, --secondary, etc.)

### Adding New Modules
1. Create folder in `/app`
2. Add `page.tsx` using DashboardLayout
3. Update navigation in `components/dashboard-layout.tsx`
4. Create mock data in `/lib/mock-data.ts`

## API Integration Points

The system is designed to connect to:
- **Payment Gateways**: Razorpay, PayU API endpoints
- **GPS Tracking**: Google Maps API for real-time tracking
- **AI Services**: OpenAI API for ChatGPT integration
- **Email Service**: SendGrid or similar for notifications
- **Database**: PostgreSQL/MongoDB for persistent data

## Performance Optimizations

- Server-side rendering with Next.js 16
- Optimized images and lazy loading
- Component-level code splitting
- Efficient state management with Context API
- Responsive design with mobile-first CSS

## Security Considerations

- Input validation on all forms
- RBAC prevents unauthorized access
- Sensitive data handling in auth context
- Environment variables for API keys
- HTTPS ready deployment

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Real database integration
- Advanced AI evaluation system
- Video conferencing integration
- Mobile app (React Native)
- Batch processing for large institutions
- Advanced analytics and reporting
- Custom branding per institution
- Multi-language support

## Deployment

### Deploy to Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_API_URL=your_api_url
NEXTAUTH_SECRET=your_secret
```

## Support & Documentation

- **Landing Page**: Feature overview and institution benefits
- **In-App Help**: Contextual help in each module
- **Pricing Guide**: Detailed feature comparison
- **Admin Dashboard**: System analytics and management

## License

Built with v0 by Vercel. Studybase Pro demonstrates comprehensive education platform development with modern web technologies.

---

**Version**: 1.0.0  
**Last Updated**: November 2024  
**Status**: Production Ready (Demo)
