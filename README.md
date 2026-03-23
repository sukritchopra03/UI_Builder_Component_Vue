# UI Builder Component (Vue)

This project is a Vue + Vite app compatible with Node 18.20.x.

## Setup

1. Install dependencies:

   npm install

2. Start the development server:

   npm run dev

3. Build for production:

   npm run build

## Behavior

- `App.jsx` contains a button that opens a full-screen overlay.
- The overlay has a grey blurred background and a top slider.
- Slider `0` shows a small oval chatbox where HTML can be pasted.
- Slider `1` shows a full preview of the HTML via an iframe.
- Returning slider back to `0` preserves the typed HTML input.
- The overlay itself supports scrolling.
