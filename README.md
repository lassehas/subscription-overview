# Subscription Overview

A comprehensive web application for managing and tracking subscription services. Users can efficiently store, manage, and view their subscriptions with real-time cost calculations and intuitive navigation.

## Features

### Core Functionality
- **Add Subscriptions**: Easy form to add subscription details (name, cost, category, billing cycle)
- **Edit Subscriptions**: Inline editing of subscription information
- **Delete Subscriptions**: Safe deletion with confirmation modal
- **Real-time Calculations**: Automatic total monthly cost updates
- **Data Persistence**: Local storage maintains data between sessions

### User Experience
- **Responsive Design**: Mobile-first approach, works on all devices
- **Search & Filter**: Find subscriptions by name or category
- **Sort Options**: Sort by name, cost, or category
- **Category Breakdown**: Visual breakdown of spending by category
- **Summary Dashboard**: Total subscriptions, average cost, yearly projection

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Friendly**: Semantic HTML and ARIA labels
- **High Contrast Mode**: Support for accessibility preferences
- **Focus Management**: Clear focus indicators
- **Reduced Motion**: Respects user motion preferences

## Getting Started

### Prerequisites
- Modern web browser

### Installation & Usage

1. Clone or download the project files
2. Open `index.html` directly in your web browser

### Usage

1. **Add a Subscription**: Fill out the form at the top with subscription details
2. **View Subscriptions**: All subscriptions appear in the list below
3. **Edit**: Click "Edit" button on any subscription to modify it
4. **Delete**: Click "Delete" button and confirm to remove a subscription
5. **Search**: Use the search bar to find specific subscriptions
6. **Filter**: Select categories from the dropdown to filter results
7. **Sort**: Choose sorting options to organize your list

## Technical Details

### Architecture
- **Vanilla JavaScript**: No framework dependencies for lightweight performance
- **CSS Grid & Flexbox**: Modern layout techniques for responsive design
- **Local Storage API**: Client-side data persistence
- **ES6+ Features**: Modern JavaScript syntax and features

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### File Structure
```
subscription-overview/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Development

### Code Organization
- **SubscriptionManager Class**: Main application logic
- **Event-driven Architecture**: Clean separation of concerns
- **Validation System**: Client-side form validation
- **Responsive CSS**: Mobile-first responsive design

### Performance Features
- **Efficient DOM Updates**: Minimal DOM manipulation
- **Local Storage**: Fast data access without server calls
- **Optimized CSS**: Minimal and efficient stylesheets
- **Lazy Loading**: Components load only when needed

## Contributing

This is a complete, standalone application ready for production use. For customization:

1. Modify categories in both HTML select options and JavaScript
2. Adjust styling in `styles.css` for brand customization
3. Extend functionality in `script.js` for additional features
4. Add new form fields following the existing pattern

## License

MIT License - Feel free to use and modify for your needs.