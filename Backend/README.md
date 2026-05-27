# SHIELD.ai Backend

This is the Python backend for the SHIELD.ai Women's Safety platform. It is built using **FastAPI** and provides deepfake image detection, GPS metadata extraction & stripping, adversarial image protection, guardian notification gateways (via WhatsApp/SMS), and automated forensic/takedown report generation (PDF).

## Features

1. **Anti-Deepfake Detection**: Leverages AI models (Hugging Face Transformers/PyTorch) to analyze images for signs of digital manipulation or deepfaking.
2. **Metadata Stripping**: Extracts location data (GPS coordinates) from uploaded images and strips EXIF tags to preserve privacy.
3. **Adversarial Image Protection**: Adds imperceptible noise, smart blurring, or honey pixels to protect uploaded photos from being utilized by deepfake generation algorithms.
4. **Guardian Alert Engine**: Automatically notifies designated emergency contacts via SMS and WhatsApp alerts in case of high-alert triggers or SOS events.
5. **Takedown & Forensic Reporting**: Generates five structured legal/complaint documents:
   - Platform takedown request (Instagram, Twitter, etc.)
   - Police/Cybercrime Complaint draft (tailored for cybercrime.gov.in)
   - Master forensic verification sheet
   - Lawyer legal brief
   - Evidence bundle list

## System Prerequisites

- Python 3.10 or later
- SQLite (default) or PostgreSQL

## Installation & Setup

1. **Navigate to the Backend directory**:
   ```bash
   cd Backend
   ```

2. **Create and activate a virtual environment**:
   ```bash
   python -m venv venv
   # Windows (PowerShell)
   .\venv\Scripts\Activate.ps1
   # Linux/macOS
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment Configuration**:
   Copy `.env.example` to `.env` and configure your secret key and database URL.
   ```bash
   copy .env.example .env
   ```

5. **Run the Database Migrations & Startup**:
   Database tables are automatically verified and created by SQLAlchemy when starting up the app.
   ```bash
   uvicorn main:app --reload
   ```
   The backend API docs will be available at `http://127.0.0.1:8000/docs` (Swagger UI).

## API Documentation

### Authentication & Users (`auth.py`)
- `POST /auth/register`: Register a new user
- `POST /auth/login`: Login user and receive a JWT access token
- `POST /auth/face-enroll`: Register facial biometric hashes for face verification
- `POST /auth/face-verify`: Biometric verification endpoint
- `GET /auth/stealth`: Fetch decoy and stealth settings for a user

### Safety Core Operations (`main.py`)
- `GET /`: Health check / Welcome
- `POST /upload`: Upload an image file for deepfake scoring, GPS scanning, adversarial protection, and basic PDF report creation
- `POST /strip`: Remove EXIF GPS tags from an uploaded image
- `GET /download-protected/{filename}`: Download the protected image containing adversarial noise
- `GET /download`: Download the metadata-stripped image
- `GET /download-report/{report_name}`: Download PDF forensic reports

### SOS & Guardian Alerts (`sos_routes.py`, `main.py`)
- `POST /sos`: Trigger a silent or loud SOS notification to guardians
- `POST /guardians/add`: Add a trusted contact (guardian) with phone and email
- `GET /guardians/list`: List enrolled guardians

### Legal & Platform Takedown (`main.py`)
- `POST /takedown/alert`: Generate an alert summary report before triggering a full takedown
- `POST /takedown/generate-package`: Generate complete 5-PDF takedown packages and alert guardians about the target platforms

## Running Tests

To run the unit and integration tests:
```bash
pytest
```
Test files are prefixed with `test_` (e.g., `test_takedown.py`, `test_stealth.py`).
