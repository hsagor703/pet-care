<!-- Readme.md: Add a meaningful readme.md file with the name of your website
and a live site URL on client side. Include a minimum of five bullet points to
feature your website. -->

# 🐾 PetCare Hub

## 🏷️ Project Name

**PetCare Hub**

---

## 🎯 Purpose

PetCare Hub is a React-based web application designed to help pet owners find trusted pet care services, read useful pet care tips, and connect with experienced veterinarians.  
It provides an easy-to-use interface for managing pet-related information and services in one place.

---

## 🌐 Live URL
```
https://assignment-9-pet-care.web.app/
```
## 🚀 Github Repository Link
```
https://github.com/hsagor703/pet-care
```
---

## ⚙️ Key Features

- 🧑‍💻 **User Authentication** (Signup & Login with Firebase)
- 🐶 **Pet Services Listing** (with image, name, price & rating)
- 🔍 **View Details Page** for each service
- ❄️ **Winter Care Tips** section
- 👩‍⚕️ **Meet Our Expert Vets** section
- 📱 **Responsive Design** for all devices
- 🔔 **Error & Success Toast Messages**
- 🔄 **Loading Spinner** while data is fetching
- 🧭 **Persistent Navbar & Footer**

---

## 📦 NPM Packages Used

| Package            | Purpose                           |
| ------------------ | --------------------------------- |
| **react-router**   | For routing and navigation        |
| **firebase**       | For authentication (login/signup) |
| **react-icons**    | For using modern icons            |
| **react-toastify** | For showing toast notifications   |
| **react-loading**  | For showing loading spinners      |
| **tailwindcss**    | For styling and responsive design |

---


  ## Instructions to Run the Project Locally

1. **Clone the repository**:
    ```bash
    git clone https://github.com/hsagor703/pet-care
    ```

2. **Navigate to the project directory**:
    ```bash
    cd pet-care
    ```

3. **Install dependencies**:
    ```bash
    npm install
    ```

4. **Set up environment variables**:  
    Create a `.env` file in the root directory and include the following variables:
    ```
   VITE_apiKey=AIzaSyDDi6InIv5c2Xnp9dNV6wM8XEL5qMSg-Jo 
   VITE_authDomain=assignment-9-pet-care.firebaseapp.com
   VITE_projectId=assignment-9-pet-care
   VITE_storageBucket=assignment-9-pet-care.firebasestorage.app 
   VITE_messagingSenderId=308934340397
   VITE_appId=1:308934340397:web:88c8219f850c73fc37eda
   
    ```

## dependencies List

**dependencies**
 ```
    "dependencies": {
    "@tailwindcss/vite": "^4.1.15",
    "aos": "^2.3.4",
    "firebase": "^12.4.0",
    "framer-motion": "^12.23.24",
    "lucide-react": "^0.546.0",
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-hot-toast": "^2.6.0",
    "react-icons": "^5.5.0",
    "react-loading": "^2.0.3",
    "react-router": "^7.9.4",
    "react-toastify": "^11.0.5",
    "tailwindcss": "^4.1.15"
  },
```
    
**devDependencies**:
```
  "devDependencies": {
  "@eslint/js": "^9.36.0",
  "@types/react": "^19.1.16",
  "@types/react-dom": "^19.1.9",
  "@vitejs/plugin-react": "^5.0.4",
  "daisyui": "^5.3.7",
  "eslint": "^9.36.0",
  "eslint-plugin-react-hooks": "^5.2.0",
  "eslint-plugin-react-refresh": "^0.4.22",
  "globals": "^16.4.0",
  "vite": "^7.1.7"
}    
```
