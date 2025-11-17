# Project Overview

This project is a personal portfolio website for a Business Process Automation (BPA) Specialist. It is a single-page application (SPA) built with React and Vite. The portfolio showcases the specialist's projects and includes a chatbot powered by the Gemini API for interactive engagement.

## Main Technologies

*   **Frontend:** React, TypeScript, Vite
*   **Styling:** Tailwind CSS (inferred from class names like `min-h-screen`, `bg-gray-900`, etc.)
*   **AI:** Google Gemini API

## Architecture

The application is structured as follows:

*   **`App.tsx`:** The main component that handles page routing and renders the different pages.
*   **`components/`:** Contains the React components for the different sections of the portfolio, such as the homepage, about page, projects page, and the chatbot.
*   **`services/`:** Includes the `geminiService.ts` file, which is responsible for interacting with the Gemini API.
*   **`constants.ts`:** Defines constant data used throughout the application, such as navigation links and project information.
*   **`types.ts`:** Contains TypeScript type definitions for the application's data structures, such as `Project` and `Page`.

# Building and Running

To build and run the project, follow these steps:

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your Gemini API key:
    ```
    GEMINI_API_KEY=your_api_key
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Build for production:**
    ```bash
    npm run build
    ```

# Development Conventions

*   **Component-Based Architecture:** The application is built using a component-based architecture, with each component responsible for a specific part of the UI.
*   **TypeScript:** The project uses TypeScript for static typing, which helps to improve code quality and reduce errors.
*   **Styling:** The project appears to use Tailwind CSS for styling, based on the utility classes used in the components.
*   **State Management:** The application uses React's built-in state management (`useState`) to manage the current page and the selected project.
