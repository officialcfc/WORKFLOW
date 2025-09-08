# Finexy Sales Dashboard

## Overview

This is a responsive sales overview dashboard called "Finexy" that provides a modern interface for viewing sales data and analytics. The project is built as a client-side web application using vanilla HTML, CSS, and JavaScript with Bootstrap 5 for styling and Chart.js for data visualization. The dashboard features a collapsible sidebar navigation, responsive design for mobile devices, and placeholder areas for various sales metrics and charts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Pure Client-Side Application**: Built with vanilla HTML, CSS, and JavaScript without any backend framework
- **Component-Based Layout**: Modular design with separate sidebar, main content area, and dashboard widgets
- **Responsive Design**: Mobile-first approach using Bootstrap 5's grid system and custom CSS media queries
- **State Management**: Simple DOM manipulation and CSS class toggling for UI interactions

### UI/UX Design Patterns
- **Collapsible Sidebar**: Space-efficient navigation that can expand/collapse on desktop and slide in/out on mobile
- **Dashboard Layout**: Card-based layout for displaying various metrics and charts
- **Modern Visual Design**: Uses CSS custom properties for consistent theming and styling

### Styling Strategy
- **CSS Custom Properties**: Centralized color scheme and sizing variables for easy theming
- **Bootstrap Integration**: Leverages Bootstrap 5 for responsive utilities while maintaining custom design
- **Component Isolation**: Each UI component has dedicated CSS rules for maintainability

### Data Visualization
- **Chart.js Integration**: Configured for responsive charts with custom styling options
- **Modular Chart Configuration**: Reusable chart options and configurations in JavaScript

### Responsive Behavior
- **Breakpoint-Based Design**: Different sidebar behaviors for desktop (collapse) vs mobile (overlay)
- **Touch-Friendly**: Mobile-optimized interactions with appropriate touch targets
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with interactive features

## External Dependencies

### CDN-Based Libraries
- **Bootstrap 5.3.3**: CSS framework for responsive design and UI components
- **Bootstrap Icons 1.11.3**: Icon library for consistent iconography throughout the interface
- **Chart.js 4.4.3**: JavaScript charting library for data visualization and analytics displays

### Browser APIs
- **DOM API**: For element manipulation and event handling
- **CSS Grid/Flexbox**: For layout structure and responsive design
- **Local Storage**: Potentially used for persisting user preferences (sidebar state, theme settings)

### No Backend Dependencies
- This is a static frontend application with no server-side requirements
- All data is currently hardcoded or mock data for dashboard elements
- Weekly and monthly reports are stored locally using browser localStorage
- Future backend integration would require API endpoints for real sales data and report persistence

## Recent Updates

### Enhanced Interactive Features (August 2025)
- **Advanced Card Animations**: Implemented smooth hover effects with scale transforms, elevated shadows, and color transitions
- **Comprehensive Responsive Design**: Added Bootstrap-style breakpoints for optimal viewing on all devices (mobile, tablet, desktop)
- **Functional Table Operations**: Built working search, sort, and pagination for the orders table
- **Dynamic Chart Controls**: Added "This Week"/"This Month" dropdown that updates revenue chart data
- **Customer Profile Integration**: Added profile images next to customer names in the orders table
- **Enhanced UX**: Hover animations on KPI cards change icon colors and scale elements for better user feedback
- **Admin Profile Dropdown**: Added comprehensive profile menu with account settings, billing, help options, and secure sign-out
- **Notification Indicator**: Implemented animated orange notification dot on bell icon that disappears when clicked
- **Weekly Report Chatbot**: Implemented sliding chatbot panel for submitting weekly reports with deadline tracking
- **Report Management System**: Created comprehensive reports page with weekly/monthly report viewing and automatic monthly compilation
- **Local Data Persistence**: All reports are saved to localStorage with timestamps and status tracking
- **Staff Scheduling System**: Built comprehensive staff scheduling system for 15-person team with automatic and manual scheduling capabilities
- **Admin Window Controls**: Implemented time-based restrictions (Monday 12:00 AM to Wednesday 4:00 PM) for manual schedule overrides
- **Automatic Schedule Generation**: Smart algorithm that ensures 3-day work weeks (fixed Mon/Tue + 1 flexible day) with random distribution
- **Schedule Management**: Full CRUD operations for staff management, schedule viewing, editing, and CSV export functionality
- **Nigerian Holiday Integration**: Integrated comprehensive Nigerian public holiday calendar with API support and local fallback data
- **Holiday-Aware Scheduling**: Automatic prevention of scheduling on public holidays with visual indicators and notifications
- **Enhanced Modal UI**: Redesigned scheduling modals with appealing gradients, staff avatars, and intuitive action buttons
- **Real-Time Holiday Alerts**: Dashboard displays upcoming Nigerian holidays with automatic notifications and scheduling adjustments