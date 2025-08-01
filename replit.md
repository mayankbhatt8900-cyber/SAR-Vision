# SAR-Vision Disaster Response Drone Dashboard

## Overview

This project is a Flask-based web application for a disaster response drone dashboard called "SAR-Vision". It provides a visual interface for monitoring emergency response operations with features like fire detection and real-time status monitoring. The application uses a simple client-server architecture with a Python Flask backend serving static HTML, CSS, and JavaScript for the frontend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a traditional MVC (Model-View-Controller) pattern implemented with Flask:

- **Backend**: Python Flask web framework serving as the application server
- **Frontend**: HTML templates with Bootstrap 5 for responsive design, custom CSS for theming, and vanilla JavaScript for interactivity
- **Templating**: Jinja2 templates (Flask's default) for server-side rendering
- **Static Assets**: CSS and JavaScript files served directly by Flask

### Architectural Decisions

1. **Flask Framework Choice**: Chosen for its simplicity and rapid development capabilities, perfect for a dashboard application that primarily serves web content
2. **Server-Side Rendering**: Uses traditional HTML templates rather than a separate frontend framework, reducing complexity for a dashboard-style application
3. **Bootstrap Integration**: Leverages Bootstrap 5 for responsive design and consistent UI components
4. **Environment-Based Configuration**: Uses environment variables for sensitive configuration like session secrets

## Key Components

### Backend Components
- **app.py**: Main Flask application file containing route definitions and app configuration
- **main.py**: Application entry point that imports and runs the Flask app

### Frontend Components
- **templates/index.html**: Main dashboard template with Bootstrap layout and emergency response UI elements
- **static/css/style.css**: Custom CSS with disaster response theme, CSS variables for consistent styling, and responsive design
- **static/js/dashboard.js**: Interactive dashboard functionality with card interactions, keyboard navigation, and status updates

### Core Features
- **Dashboard Cards**: Interactive cards for different emergency response features (fire detection, human detection, GPS tracking, aid drop, camera feed)
- **Live GPS Tracking**: Real-time coordinate updates every 2 seconds with simulated drone movement
- **Aid Drop System**: Interactive deployment with random coordinate generation and visual feedback
- **Mission Control**: Dynamic mission logging with timestamps and fake mission data generation
- **Solar Power Management**: Battery charging simulation with progress bar and visual indicators
- **Status Monitoring**: Real-time status indicators for various systems
- **Responsive Design**: Mobile-friendly interface using Bootstrap grid system
- **Accessibility**: Keyboard navigation and ARIA attributes for screen readers
- **Interactive Notifications**: Custom notification system with detailed mission/operation feedback

## Data Flow

The application now features dynamic client-side simulation with the following data flow:

1. **Request Handling**: Flask receives HTTP requests on the root route (`/`)
2. **Template Rendering**: Server renders the `index.html` template with initial static data
3. **Static Asset Serving**: CSS and JavaScript files are served to enhance the user interface
4. **Client-Side Simulation**: JavaScript handles real-time data simulation including:
   - GPS coordinate updates every 2 seconds
   - Battery charging simulation with progress tracking
   - Mission logging with timestamps and generated data
   - Aid drop deployment with coordinate generation
   - Interactive status updates and notifications

*Note: All data is simulated client-side for demonstration purposes. The architecture supports easy integration with real drone APIs and data sources.*

## External Dependencies

### Python Dependencies
- **Flask**: Web framework for serving the application
- **Standard Library**: Uses `os` module for environment variable access

### Frontend Dependencies (CDN-based)
- **Bootstrap 5**: CSS framework for responsive design and UI components
- **Font Awesome 6**: Icon library for emergency response and dashboard icons

### Rationale
- CDN-based dependencies were chosen to reduce bundle size and leverage browser caching
- Flask provides a minimal, lightweight backend suitable for dashboard applications
- No database dependencies currently, making deployment simple and reducing infrastructure requirements

## Deployment Strategy

The application is configured for flexible deployment:

### Development
- Runs on `0.0.0.0:5000` with debug mode enabled
- Hot-reloading for development efficiency
- Environment variables for configuration

### Production Considerations
- Session secret configurable via environment variables
- Host and port settings suitable for containerization
- Static file serving handled by Flask (suitable for small-scale deployments)

### Deployment Options
1. **Direct Python Execution**: Can be run directly with `python main.py`
2. **Container Ready**: Structure supports Docker containerization
3. **Platform Deployment**: Compatible with platforms like Heroku, Railway, or cloud providers

*Note: For production deployments, consider using a WSGI server like Gunicorn and serving static files through a reverse proxy like Nginx.*