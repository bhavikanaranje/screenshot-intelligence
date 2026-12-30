# 📸 Screenshot Intelligence

### AI-Powered Screenshot Organizer & Smart Search Platform

Screenshot Intelligence is a web-based application that helps users organize, search, and manage screenshots effortlessly. It uses Optical Character Recognition (OCR) to extract text from images, making screenshot content searchable.

🔗 **Live Demo:** https://screenshot-intelligence-one.vercel.app/

---

## 🚀 Features

- **Screenshot Upload:** Upload multiple screenshots at once.
- **OCR Text Extraction:** Extract readable text using Tesseract.js.
- **Smart Search:** Search screenshots using extracted text and filenames.
- **Automatic Categorization:** Categorize screenshots into Programming, Notes, and Other.
- **Screenshot Preview:** Preview uploaded screenshots.
- **Dashboard Analytics:** View total screenshots and category statistics.
- **Download Extracted Text:** Download OCR results as TXT files.
- **Delete Screenshots:** Remove unwanted screenshots.
- **Local Storage:** Retain screenshot data in browser storage.

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Tesseract.js
- LocalStorage

### Backend
- Python
- FastAPI
- Uvicorn

### Deployment
- Vercel – Frontend
- Render – Backend
- GitHub – Version Control

---

## ⚙️ How It Works

1. Upload one or multiple screenshots.
2. Tesseract.js processes the images using OCR.
3. Text is extracted from the uploaded screenshots.
4. Screenshots are automatically categorized.
5. Extracted content is saved in browser LocalStorage.
6. Search and filter screenshots whenever required.
7. Download extracted text or delete screenshots.

---

## 💻 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/bhavikanaranje/screenshot-intelligence.git
```

### 2. Run the frontend

```bash
cd screenshot-intelligence/frontend
npm install
npm install tesseract.js
npm run dev
```

### 3. Run the backend

Open another terminal:

```bash
cd screenshot-intelligence/backend
python -m venv .venv
```

Activate the environment:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install fastapi uvicorn
```

Start the server:

```bash
uvicorn main:app --reload
```

Backend documentation:

`http://127.0.0.1:8000/docs`

---

## 🌐 Deployment

- Frontend: https://screenshot-intelligence-one.vercel.app/
- Backend: https://screenshot-intelligence.onrender.com/

---

## 🔮 Future Improvements

- Cloud-based screenshot storage.
- User authentication and profiles.
- AI-powered screenshot summarization.
- More advanced automatic categorization.
- Semantic search functionality.
- Duplicate screenshot detection.
- Improved dashboard analytics.

---
## 📸 Project Screenshots

### Dashboard
![Dashboard](Screenshot%202026-12-31%20001151.png)

### Screenshot Preview
![Preview](Screenshot%202026-12-31%20001218.png)

### OCR Text Extraction
![OCR](Screenshot%202026-12-31%20001626.png)


## 👩‍💻 Developed By

**Bhavika Naranje**

BE – Computer Science Engineering (AI & ML)

GitHub: https://github.com/bhavikanaranje

---

⭐ If you find this project interesting, consider giving it a star!

