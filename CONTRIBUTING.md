# Contributing to SHIELD.ai

Thank you for your interest in contributing to SHIELD.ai! As a women's safety, anti-deepfake, and privacy platform, contributors help make our tools more robust, reliable, and accessible.

Please review the guidelines below to get started.

## Code of Conduct

All contributors must adhere to our [Code of Conduct](CODE_OF_CONDUCT.md) in all community spaces and code platforms.

## How Can I Contribute?

- **Reporting Bugs**: Open an issue on GitHub describing the bug, how to reproduce it, and the environment you are running.
- **Suggesting Enhancements**: Open a feature request explaining the enhancement and its value to the platform.
- **Submitting Code Changes**: Fork the repository, create a branch, write code, run tests, and submit a pull request.

## Local Development Setup

SHIELD.ai is split into two main modules:
1. **Backend**: FastAPI (Python 3.10+)
2. **Frontend**: React + Vite (Node.js 18+)

### Setup Branches
Please base your changes on the `main` or development branch. Use descriptive branch names:
- `feature/your-feature-name`
- `bugfix/issue-description`

### Backend Development
1. Navigate to the `Backend` folder:
   ```bash
   cd Backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows (PowerShell):
   .\venv\Scripts\Activate.ps1
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Copy the environment template and configure:
   ```bash
   copy .env.example .env
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```
6. Run backend test suite:
   ```bash
   pytest
   ```

### Frontend Development
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Build the application to verify compilation:
   ```bash
   npm run build
   ```
5. Run the ESLint linter:
   ```bash
   npm run lint
   ```

## Pull Request Guidelines

1. Ensure all code tests pass (`pytest` on backend, `npm run build` & `npm run lint` on frontend).
2. Keep pull requests focused on a single change or bugfix.
3. Write clear commit messages and describe the changes in the Pull Request description.
4. Ensure no credentials or local DB files are tracked by Git.
