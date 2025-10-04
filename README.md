# Mood2Food UI

A clean, mobile-friendly React app that suggests meals based on your mood and cravings.

## Features

- 🎭 Six mood options with emojis (excited, happy, calm, sad, tired, angry)
- 💭 Custom prompt input for cravings and feelings
- 🍽️ AI-powered meal suggestions via API
- 🛒 Order integration with Chowdeck and Glovo
- 👨‍🍳 Recipe links to YouTube cooking videos
- 📱 Fully responsive and mobile-friendly design
- 🎨 Clean, modern UI with gradient backgrounds

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## API Integration

The app integrates with the Mood2Food API at `https://foodsuggester.onrender.com/suggestions`:
- Sends `mood` and `prompt` as query parameters
- Receives meal suggestions with names and reasons
- Displays results on a separate page with action buttons

## Build

To create a production build:
```bash
npm run build
```

## Technologies Used

- React 18
- React Router DOM
- CSS3 with modern features
- Responsive design principles
- SVG favicon with cutlery emoji
