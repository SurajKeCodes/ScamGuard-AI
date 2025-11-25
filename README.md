<h2 align="center"> 💻👨🏻‍💻ScamGuard AI – Project Snapshots</h2>

### 🧩***The Ultimate AI-Powered Ecosystem for Fraud Detection, Digital Safety, and Career Acceleration.***

***ScamGuard AI is a next-generation web application powered by Google Gemini 2.5 Flash. It provides a unified command center to protect users from modern digital threats (Deepfakes, UPI fraud, Job scams) while empowering their careers with AI-driven tools (ATS Resume Builder, Mock Interviewer).***
<p align="center">
<table align="center" border="2" cellspacing="10" cellpadding="10" style="border-color:#00FFFF;">

  <tr>
    <td align="center">
      <img width="1911" height="879" src="https://github.com/user-attachments/assets/0d4609ab-c091-400b-b45e-79c0fe8c683b" />
    </td>
    <td align="center">
      <img width="1919" height="871" src="https://github.com/user-attachments/assets/5fd775ad-3bdd-4be5-a755-56b0b16ab492" />
    </td>
  </tr>

  <tr>
    <td align="center">
      <img width="1919" height="878" src="https://github.com/user-attachments/assets/4c1fe321-455e-4bf4-9bef-bc197c282622" />
    </td>
    <td align="center">
      <img width="1919" height="883" src="https://github.com/user-attachments/assets/1e2d2012-32f1-4c3b-8332-1422505dcbe9" />
    </td>
  </tr>

  <tr>
    <td align="center">
      <img width="1919" height="914" src="https://github.com/user-attachments/assets/e65f35cd-494c-4776-b2d1-38a6b15eef27" />
    </td>
    <td align="center">
      <img width="1919" height="927" src="https://github.com/user-attachments/assets/9ef87066-a533-4c2b-b29f-428de0f87157" />
    </td>
  </tr>

  <tr>
    <td align="center">
      <img width="1919" height="892" src="https://github.com/user-attachments/assets/05169998-6b38-47da-8110-d8006fe696dc" />
    </td>
    <td align="center">
      <img width="1919" height="882" src="https://github.com/user-attachments/assets/d2315173-46d7-46dd-9c09-798b335c7f0b" />
    </td>
  </tr>

  <tr>
    <td align="center" colspan="2">
      <img width="1911" height="879" src="https://github.com/user-attachments/assets/3a5828d9-9fe0-4921-90d5-dfda9a923c7a" />
    </td>
  </tr>

</table>
</p>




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

### 🤝 Connect With Me  
<p align="left">
  <a href="https://linkedin.com/in/surajborkute" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" />
  </a>
  <a href="mailto:surajborkute@gmail.com">
    <img src="https://img.shields.io/badge/Gmail-D14836?style=for-the-badge&logo=gmail&logoColor=white" />
  </a>
  <a href="https://wa.me/9518772281" target="_blank">
    <img src="https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" />
  </a>
  <a href="https://suraj-borkute-portfolio.vercel.app/" target="_blank">
    <img src="https://img.shields.io/badge/Portfolio-000000?style=for-the-badge&logo=vercel&logoColor=white" />
  </a>
</p>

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
