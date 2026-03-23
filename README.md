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

- The app automatically discovers HTML files in the `html` folder.
- A dropdown lists all available HTML files.
- Selecting a file renders its live UI in a large preview panel.
- `LivePreview` is registered globally and can be reused anywhere in the app.
