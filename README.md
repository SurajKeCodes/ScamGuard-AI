# 🛡️ ScamGuard AI - Advanced Fraud Defense & Career Suite

![ScamGuard AI Banner](https://via.placeholder.com/1200x400/0f172a/3b82f6?text=ScamGuard+AI+|+Unified+Cyber+Defense)

> **The Ultimate AI-Powered Ecosystem for Fraud Detection, Digital Safety, and Career Acceleration.**

ScamGuard AI is a next-generation web application powered by **Google Gemini 2.5 Flash**. It provides a unified command center to protect users from modern digital threats (Deepfakes, UPI fraud, Job scams) while empowering their careers with AI-driven tools (ATS Resume Builder, Mock Interviewer).

---

## 🚀 Key Features

### 🛡️ Cyber Defense Modules

1.  **briefcase Job Scanner (Cross-Reference Analysis)**
    *   Detects fake job offers by cross-referencing **Job Descriptions** (Text/PDF) against **Offer Letters** (Images/Screenshots).
    *   Identifies salary mismatches, domain spoofing, and logo inconsistencies.

2.  **mic Voice Shield (Deepfake Detector)**
    *   Analyzes audio files (MP3/WAV) to detect **AI-cloned voices**, "Hi Mum" scams, and high-urgency threats.
    *   Protects against "Digital Arrest" intimidation calls.

3.  **credit_card Payment Intel**
    *   **Validator**: Instantly validates UPI IDs (Regex) and Credit Card numbers (Luhn Algorithm).
    *   **Context Analysis**: Analyzes screenshots of QR codes or payment requests to detect fee scams and fake banking apps.

4.  **link Phishing Guard**
    *   Scans suspicious URLs, SMS texts, and email screenshots.
    *   Identifies credential harvesting and fake login pages.

5.  **user_check Identity & Profile Scanner**
    *   Analyzes social media bios and profile pictures to spot **Catfishing**, **Romance Scams**, and Bot accounts.

6.  **siren SOS Emergency Response**
    *   A panic mode providing immediate, step-by-step protocols for victims of:
        *   **Digital Arrest**
        *   **Sextortion**
        *   **Financial Fraud** (UPI/Bank)
        *   **Identity Theft**

---

### 💼 Career Acceleration Suite

1.  **file_text Professional Resume Builder**
    *   **AI Writer**: Converts rough notes into professional bullet points with action verbs.
    *   **3 Premium Themes**: Modern, Classic, and Minimal.
    *   **PDF Export**: Generates clean, ATS-friendly A4 PDFs using client-side rendering.
    *   **JSON Backup**: Save and reload your resume data anytime.

2.  **search ATS Resume Scanner**
    *   Scores your resume (0-100) against specific Job Descriptions.
    *   Identifies missing keywords and suggests improvements.
    *   Generates **Direct Search Links** for LinkedIn and Internshala based on your profile.

3.  **message_square AI Mock Interview Coach**
    *   Real-time chat with a "Ruthless HR Manager" persona.
    *   Conducts role-specific interviews (e.g., React Developer, Marketing Manager).
    *   Provides instant feedback on your answers.

---

### 🎓 Education & Gamification

*   **brain Scam Academy**: An interactive quiz module to train users on identifying social engineering tactics.
*   **Live Threat Map**: Visual dashboard showing simulated real-time threats blocked globally.

---

## 🛠️ Tech Stack

*   **Frontend**: React 18, TypeScript, Vite
*   **AI Engine**: Google Gemini 2.5 Flash (Multimodal: Text, Image, Audio)
*   **Styling**: Tailwind CSS (Glassmorphism UI)
*   **Visualization**: Recharts (Data visualization)
*   **PDF Engine**: html2pdf.js (Client-side generation)
*   **Icons**: Lucide React

---

## 📦 Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/yourusername/scamguard-ai.git
    cd scamguard-ai
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Configure API Key**
    *   Get your API key from [Google AI Studio](https://aistudio.google.com/).
    *   Create a `.env` file in the root directory:
    ```env
    API_KEY=your_google_gemini_api_key_here
    ```
    *   *Note: In the current web container environment, the key is handled via process.env automatically.*

4.  **Run the Application**
    ```bash
    npm start
    ```

---

## 🖥️ Usage Guide

1.  **Scanning a Job Offer**:
    *   Go to **Job Scanner**.
    *   Paste the email text or upload the Job Description PDF.
    *   Upload the screenshot of the Offer Letter.
    *   Click **Analyze**.

2.  **Building a Resume**:
    *   Go to **Career Tools** > **Resume Builder**.
    *   Enter your details (Experience, Skills, etc.).
    *   Click **Generate**.
    *   Select a Theme (Modern/Classic/Minimal).
    *   Click **Download PDF**.

3.  **Emergency (SOS)**:
    *   Click the red **SOS** button on the Dashboard.
    *   Select the type of incident (e.g., Digital Arrest).
    *   Follow the immediate action checklist.

---

## 🤝 Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

**Built with ❤️ for a Safer Digital World.**
