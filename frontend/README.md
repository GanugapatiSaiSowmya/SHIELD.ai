# SHIELD.ai Frontend

This is the web-based client interface for **SHIELD.ai**, a privacy and personal safety application designed for women. It is built using **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion** for smooth, responsive animations.

## Core Interface Modules

1. **Upload Guard**: Upload photos to inspect them. It reports deepfake risk metrics, extracts embedded GPS coordinates, strips metadata, and applies adversarial noise layers to secure photos before uploading them to social media.
2. **Takedown Portal**: Generates formal platform complaints, cyber police filings, and legal briefs to expedite the removal of unauthorized or altered images online.
3. **Guardian SOS**: A fast trigger dashboard that alerts trusted contacts with emergency messages.
4. **Stealth Settings**: Allows configuring decoy modes. If a user is forced to open the app, it can display a fully functional "Decoy" page (such as a calculator skin) to hide the underlying safety platform.
5. **Face Verification**: Integrates webcam-based face enrollment and verification as an additional layer of access control.

## Installation & Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` to configure your API backend connection:
   ```bash
   copy .env.example .env
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   The application will run locally at `http://localhost:5173`.

## Commands Reference

- **Development Server**: `npm run dev` (starts Vite dev server)
- **Production Build**: `npm run build` (compiles and bundles the application to `dist/` directory)
- **Preview Production Build**: `npm run preview` (runs the compiled bundle locally)
- **Linting**: `npm run lint` (runs ESLint checks on Javascript files)

## Project Structure

- `src/components/`: Reusable components (buttons, layout wrappers, headers, sidebar, decoy interfaces)
- `src/context/`: Global contexts for Application Theme (Dark/Light/Cyberpunk) and Toast notifications
- `src/modules/`: Individual feature layouts (GuardianSOS, Settings, SupportHub, Takedown, UploadGuard)
- `src/pages/`: Main page routes (AuthPage, FaceVerify, Landing)
- `src/utils/`: Mock data and UI utility helper functions

