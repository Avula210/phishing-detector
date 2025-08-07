# PhishGuard – Smart Anti-Phishing Browser Extension

PhishGuard is a lightweight Chrome extension that helps users detect phishing threats while browsing. It integrates the VirusTotal API to scan URLs in real time and alerts users when they visit suspicious or malicious sites.

##  Features
- Real-time URL scanning using VirusTotal
- Warns users about phishing and harmful domains
- Lightweight and fast — minimal browser impact
- Built using Manifest V3 (latest Chrome extension standard)

##  Tech Stack
- **Languages**: JavaScript, HTML, CSS
- **API**: VirusTotal Public API
- **Tools**: VS Code, Chrome DevTools, Postman
- **Security Concepts**: URL pattern detection, phishing link reputation, client-side validation

##  How to Install (Development Mode)
1. Clone or download this repository
2. Open Chrome → go to `chrome://extensions`
3. Enable "Developer Mode"
4. Click "Load Unpacked" → select the project folder
5. Visit a webpage and test phishing detection

##  Example Use
- User opens a suspicious link → Extension calls VirusTotal API
- If flagged → extension shows a warning banner
- Else → page loads normally

## Disclaimer
This tool is intended for educational and demonstration purposes. For enterprise-grade phishing protection, consider using advanced threat detection systems.

