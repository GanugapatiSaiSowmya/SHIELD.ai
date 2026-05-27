# SHIELD.ai (Software Engineering Women Safety)

SHIELD.ai is a comprehensive personal safety, anti-deepfake, and digital privacy platform designed to empower and protect women online. The project integrates advanced image forensics, adversarial privacy protections, automated legal reporting, and discreet access controls to counter deepfake exploitation and physical safety risks.

---

## 🌟 Key Features

* **🛡️ Upload Guard (Anti-Deepfake & Metadata Strip)**:
  - Scans uploaded images for deepfake manipulation using Hugging Face Transformers models.
  - Detects, displays, and strips embedded GPS/EXIF metadata to prevent tracking.
  - Applies adversarial noise layers (such as honey pixels, smart blurring, and watermarking) to protect images from being scraped or harvested by malicious AI training generators.
* **📂 Automated Takedown Packages**:
  - Generates comprehensive forensic reports and formal takedown packages (5 custom PDFs) including platform-specific complaints (Instagram, X/Twitter, etc.), standard cyber police FIR drafts (tailored for India's `cybercrime.gov.in`), legal briefs, and evidence lists.
* **🚨 Discreet Guardian SOS Alerts**:
  - A fast-trigger emergency button that automatically sends location coordinates and alert messages to registered guardians via integrated WhatsApp/SMS gateways.
* **🎭 Stealth & Decoy Modes**:
  - High-security camouflage options to protect the user if they are forced to unlock their device. The interface can be set to skin itself as a fully functional decoy application (such as a working Calculator) while the safety dashboard is hidden behind custom passwords.
* **🔐 Biometric Verification**:
  - Integrates local webcam-based facial authentication to secure sensitive directories and platform settings.

---

## 🏗️ Architecture & Tech Stack

```mermaid
graph TD
    A[React Client - Vite + Tailwind 4] <-->|HTTP / JSON / FormData| B[FastAPI Web Server]
    B <-->|SQLAlchemy ORM| C[(SQLite / PostgreSQL)]
    B -->|PyTorch / Transformers| D[Deepfake Detection Model]
    B -->|FPDF / Pillow| E[PDF & Image Generation Engine]
    B -->|PyWhatKit / PyAutoGUI| F[SOS Gateway]
```

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **ORM & Database**: SQLAlchemy with SQLite (development) or PostgreSQL (production)
- **Deepfake Inference**: PyTorch & Hugging Face Transformers (ViT / ResNet)
- **Document/Image Tools**: FPDF (Forensic report PDF generation), Pillow (Image manipulation), Piexif (EXIF metadata extraction/stripping)
- **Test Framework**: Pytest

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Icons**: Lucide React & React Icons
- **HTTP Client**: Axios

---

## 🚀 Quick Start Guide

### Step 1: Clone the Repository
```bash
git clone https://github.com/GanugapatiSaiSowmya/Software-Engineering-Women-Safety.git
cd Software-Engineering-Women-Safety
```

### Step 2: Set Up Backend
1. Navigate to the Backend folder:
   ```bash
   cd Backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   .\venv\Scripts\Activate.ps1
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables:
   ```bash
   copy .env.example .env
   ```
5. Launch the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   API Docs will be hosted at `http://127.0.0.1:8000/docs`.

### Step 3: Set Up Frontend
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Configure environment variables:
   ```bash
   copy .env.example .env
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 🧪 Running Tests
To run the automated Python backend tests:
```bash
cd Backend
pytest
```

---

## 🔒 Security Policy
Please review our [Security Policy](SECURITY.md) to report vulnerabilities privately. **Do not open public GitHub issues for security bugs.**

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing
Contributions are welcome! Please check out our [Contributing Guidelines](CONTRIBUTING.md) to get started.