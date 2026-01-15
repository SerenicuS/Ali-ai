# System overview

This project is an Admin Dashboard for managing tourism data, built with React and Tailwind CSS. It is developed for the Technopreneurship subject IT 311. It allows administrators to add new place entries, including details like name, category, description, coordinates, price range, safety level, and an image URL. The data is stored in a Firebase Firestore database.

# AI feature used

This project was developed with the assistance of an AI assistant. The AI was used for:
*   Generating the initial React and Tailwind CSS layout for the Admin Dashboard.
*   Creating the `AddPlaceForm` component with specified input fields and styling.
*   Implementing the logic for handling form state, validation, and integration with Firebase Firestore for data persistence.
*   Debugging issues related to form submission and Firebase interactions.

# How to run the project

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository_url>
    cd Ali.AI-v2
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Set up Firebase:**
    *   Create a new Firebase project in the Firebase Console.
    *   Set up a Firestore database.
    *   Enable Firestore and configure your security rules (for development, you might temporarily set `allow read, write: if true;` in the `rules` tab of Firestore, but **change this for production**).
    *   Add a web app to your Firebase project and copy your Firebase configuration.
    *   Update the `firebaseConfig` object in `src/firebase.js` with your project's configuration.

4.  **Run the development server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```

    The application will typically open in your browser at `http://localhost:5173` (or another port if 5173 is in use).