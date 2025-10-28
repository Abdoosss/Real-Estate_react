# Elite Homes Website

A comprehensive real estate management platform built with React, featuring a complete dashboard for property, agent, and category management.

## 🏠 Features

### Frontend Features
- **Modern Responsive Design**: Mobile-first approach with Tailwind CSS
- **Property Listings**: Advanced filtering by type, price, bedrooms, and status
- **Property Details**: Comprehensive property information with image galleries
- **Agent Profiles**: Detailed agent information and contact details
- **Contact System**: Interactive contact forms and inquiry management
- **Testimonials**: Customer reviews and ratings
- **Multi-language Support**: Arabic and English content

### Dashboard Features
- **Complete CRUD Operations**: Add, edit, delete properties, agents, and categories
- **Property Management**: 
  - Full property lifecycle management
  - Image upload and gallery management
  - Status tracking (For Sale/For Rent)
  - Advanced search and filtering
- **Category Management**: 
  - Create and manage property types
  - Active/inactive status control
  - Property count tracking
- **Agent Management**: 
  - Agent profiles with performance metrics
  - Contact information management
  - Specialization tracking
- **Reports & Analytics**: 
  - Performance dashboards
  - Property view statistics
  - Agent performance tracking
  - Revenue analytics
- **Settings Management**: 
  - Company information
  - Contact details
  - Social media links
  - SEO settings
  - Website preferences
- **Message Management**: Handle customer inquiries and communications
- **Data Management**: 
  - **Local Storage Integration**: All data persists in browser storage
  - **Export/Import**: Complete data backup and restore functionality
  - **Data Statistics**: Real-time storage usage monitoring
  - **Bulk Operations**: Clear all data with safety confirmations

## 🛠 Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **State Management**: React Hooks (useState, useMemo, useEffect)
- **Data Persistence**: Browser Local Storage
- **Data Management**: Custom localStorage utilities

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd elite-homes-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/              # Header, Footer, Navigation
│   ├── home/               # Home page components
│   ├── ui/                 # Reusable UI components
│   └── dashboard/          # Dashboard management components
│       ├── PropertiesManagement.jsx
│       ├── CategoriesManagement.jsx
│       ├── AgentsManagement.jsx
│       ├── MessagesManagement.jsx
│       ├── ReportsManagement.jsx
│       └── SettingsManagement.jsx
├── pages/                  # Page components
│   ├── Dashboard.jsx       # Main dashboard with routing
│   ├── Properties.jsx      # Property listings with filters
│   ├── PropertyDetails.jsx # Individual property details
│   ├── About.jsx          # About page
│   └── Contact.jsx        # Contact page
├── data/                  # Static data files
│   └── properties.js      # Sample property data
└── App.jsx               # Main application component
```

## 🎯 Dashboard Routes

- `/dashboard` - Overview with statistics
- `/dashboard/properties` - Property management
- `/dashboard/categories` - Category management
- `/dashboard/agents` - Agent management
- `/dashboard/messages` - Message management
- `/dashboard/reports` - Analytics and reports
- `/dashboard/data` - **Data management and backup**
- `/dashboard/settings` - System settings

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 Key Features Implemented

### Property Management
- ✅ Add new properties with complete details
- ✅ Edit existing property information
- ✅ Delete properties with confirmation
- ✅ Search and filter properties
- ✅ Status management (For Sale/For Rent)
- ✅ Price formatting in Egyptian Pounds (EGP)
- ✅ **Dual image upload system**: URL input or device upload
- ✅ **Image preview**: Instant preview before saving
- ✅ **File validation**: Support for all common image formats
- ✅ **Enhanced image gallery**: Interactive viewing with fullscreen mode
- ✅ **Multi-image support**: Gallery system for multiple property images

### Category Management
- ✅ Create property categories (Villa, Apartment, House, etc.)
- ✅ Edit category information and descriptions
- ✅ Toggle active/inactive status
- ✅ Property count tracking per category
- ✅ Delete protection for categories with assigned properties

### Agent Management
- ✅ Add agent profiles with contact information
- ✅ Edit agent details and specializations
- ✅ Performance tracking and ratings
- ✅ Property assignment tracking
- ✅ **Profile image upload**: URL or device upload options
- ✅ **Circular image preview**: Professional profile display

### Reports & Analytics
- ✅ Property performance metrics
- ✅ View and inquiry statistics
- ✅ Agent performance tracking
- ✅ Revenue analytics
- ✅ Top performing properties

### Settings Management
- ✅ Company information management
- ✅ Contact details configuration
- ✅ Social media links
- ✅ SEO settings
- ✅ Website preferences

### Data Management & Local Storage
- ✅ **Complete Local Storage Integration**: All CRUD operations persist data
- ✅ **Automatic Data Initialization**: Default data loaded on first visit
- ✅ **Export Functionality**: Download complete data backup as JSON
- ✅ **Import Functionality**: Restore data from backup files
- ✅ **Storage Statistics**: Real-time monitoring of data usage
- ✅ **Data Validation**: Ensure data integrity on all operations
- ✅ **Bulk Operations**: Clear all data with multi-step confirmation
- ✅ **Error Handling**: Graceful handling of storage errors

## 🌐 Localization

The website supports both Arabic and English content:
- Property locations in Arabic
- Mixed content support
- RTL-friendly design considerations

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface
- Collapsible sidebar for mobile

## 🖼️ Image Upload System

The dashboard now includes a comprehensive image upload system with dual options:

### Features:
- **URL Input**: Direct image URL from the internet
- **Device Upload**: Select and upload images from local device
- **Instant Preview**: See images before saving
- **File Validation**: Automatic validation for image formats
- **Responsive Design**: Works seamlessly on all devices

### Supported Formats:
- JPG/JPEG
- PNG
- GIF
- WebP
- All common image formats

### Usage:
1. Choose between "Image URL" or "Upload from Device"
2. Enter URL or select file from device
3. Preview image instantly
4. Save with confidence

*See `IMAGE_UPLOAD_GUIDE.md` for detailed instructions.*

## 🖼️ Enhanced Image Gallery System

The application now features a comprehensive image gallery system for property viewing:

### Features:
- **Interactive Gallery**: Main image display with thumbnail navigation
- **Fullscreen Mode**: Immersive full-screen image viewing
- **Grid View**: Display all images in a responsive grid layout
- **Keyboard Navigation**: Arrow keys, Escape, and Spacebar controls
- **Auto-play Mode**: Automatic slideshow functionality
- **Image Management**: Error handling, loading states, and fallback images
- **Download & Share**: Save images locally or share via native APIs

### Gallery Controls:
- **Navigation Arrows**: Previous/next image navigation
- **Thumbnail Strip**: Quick access to any image
- **Zoom Controls**: Fullscreen viewing with zoom capabilities
- **Grid Toggle**: Switch between single and grid view modes
- **Auto-play Toggle**: Start/stop automatic slideshow

### Technical Features:
- **Responsive Design**: Optimized for all device sizes
- **Performance Optimized**: Lazy loading and image caching
- **Error Recovery**: Automatic fallback for failed image loads
- **Smooth Animations**: Framer Motion powered transitions
- **Accessibility**: Keyboard navigation and screen reader support

*See `IMAGE_GALLERY_GUIDE.md` for comprehensive documentation.*

## 💾 Local Storage System

The application now includes a comprehensive local storage system for data persistence:

### Features:
- **Automatic Persistence**: All changes are saved immediately to browser storage
- **Data Initialization**: Default data is loaded automatically on first visit
- **Export/Import**: Complete backup and restore functionality
- **Storage Monitoring**: Real-time statistics and usage tracking
- **Data Validation**: Ensures data integrity across all operations
- **Error Recovery**: Graceful handling of storage limitations and errors

### Storage Keys:
- `elite_homes_properties` - Property listings
- `elite_homes_agents` - Agent profiles
- `elite_homes_categories` - Property categories
- `elite_homes_messages` - Customer messages
- `elite_homes_settings` - Application settings

### Data Management:
Access the Data Management section in the dashboard to:
- View storage statistics
- Export all data as JSON backup
- Import data from backup files
- Clear all stored data (with safety confirmations)

*See `LOCAL_STORAGE_GUIDE.md` for comprehensive documentation.*

## 🔒 Future Enhancements

- User authentication and authorization
- Real-time notifications
- **Multi-image galleries**: Upload multiple images per property
- **Image editing tools**: Crop, resize, and enhance images
- **Cloud storage integration**: AWS S3, Cloudinary support
- **Image compression**: Automatic optimization
- Email integration
- Payment processing
- Advanced search with map integration
- Multi-language switching
- Dark mode support

## 📄 License

This project is licensed under the MIT License.