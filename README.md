# IRS Transfer Planning Dashboard

A web application for Indian government employees to plan their transfer preferences for the next year.

## Features

### 🔐 Login System

- Secure authentication with username/password
- Demo credentials: `admin` / `admin123`
- Session persistence using localStorage
- Clean, modern login interface

### 📊 Dashboard with User Details

- Displays user's basic information:
  - Name: Rajesh Kumar
  - Employee ID: EMP001
  - Current Location: Maharashtra
  - Department: Information Technology
  - Years of Service: 5 years

### 🗺️ Transfer Location Selection

- Top 5 location preference selection
- All Indian states and union territories available:
  - **States**: Andhra Pradesh, Arunachal Pradesh, Assam, Bihar, Chhattisgarh, Goa, Gujarat, Haryana, Himachal Pradesh, Jharkhand, Karnataka, Kerala, Madhya Pradesh, Maharashtra, Manipur, Meghalaya, Mizoram, Nagaland, Odisha, Punjab, Rajasthan, Sikkim, Tamil Nadu, Telangana, Tripura, Uttar Pradesh, Uttarakhand, West Bengal
  - **Union Territories**: Andaman & Nicobar Islands, Chandigarh, Dadra & Nagar Haveli, Daman & Diu, Delhi, Jammu & Kashmir, Ladakh, Lakshadweep, Puducherry
- Priority-based selection (1-5)
- Duplicate selection prevention

### 📝 Reason Input System

- Text area for each location selection to provide reasons
- Real-time validation and feedback
- Required field validation

### 💾 Data Management

- Save preferences locally
- Submit application functionality
- Form validation and error handling
- Success/error message system

## How to Use

1. **Open `index.html`** in your web browser
2. **Login** with the demo credentials: `admin` / `admin123`
3. **View your details** in the dashboard
4. **Select your top 5 locations** for transfer
5. **Provide reasons** for each selection
6. **Save** your preferences or **Submit** your application

## Additional Features

- **🎨 Modern UI/UX**: Beautiful gradient design with smooth animations
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⌨️ Keyboard Shortcuts**: Ctrl+S to save, Ctrl+Enter to submit
- **✅ Real-time Validation**: Visual feedback for form fields
- **💾 Auto-save**: Preferences are saved to localStorage
- **🚫 Duplicate Prevention**: Can't select the same location twice

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with modern design principles
- **Icons**: Font Awesome 6.0
- **Storage**: localStorage for data persistence
- **No external dependencies**: Pure vanilla JavaScript

## File Structure

```
irs/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Demo Users

1. **Admin User**

   - Username: `admin`
   - Password: `admin123`
   - Name: Rajesh Kumar
   - Current Location: Maharashtra

2. **Regular User**
   - Username: `user1`
   - Password: `password123`
   - Name: Rajesh Sharma
   - Current Location: Delhi

## Future Enhancements

- Backend integration with database
- User registration system
- Admin panel for managing applications
- Email notifications
- File upload for supporting documents
- Advanced reporting and analytics
