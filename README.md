📌 Features
Upload a vehicle image and get AI predictions for its type.

Uses Azure Custom Vision Prediction API.

Displays prediction results with confidence percentages.

Fully configurable via .env file.

🛠 Requirements
Node.js v18 or newer

An Azure Custom Vision project (Classification, single tag per image)

Prediction Key & Prediction URL from Azure

A Published Iteration in Custom Vision

⚙️ Setup
Clone the repository

bash
Copy
Edit
git clone <your-repo-url>
cd turners-vehicle-ai
Install dependencies

bash
Copy
Edit
npm install
Create .env file in the project root with:

env
Copy
Edit
PREDICTION_URL=https://australiaeast.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<project-id>/classify/iterations/<iteration-name>/image
PREDICTION_KEY=<your-prediction-key>
PORT=4001
💡 Copy the PREDICTION_URL from the Azure Custom Vision Prediction URL panel (make sure you choose the image URL, not the URL image one).

Start the server

bash
Copy
Edit
npm start
Open the app in your browser:

arduino
Copy
Edit
http://localhost:4001/
📂 Project Structure
bash
Copy
Edit
.
├── public/ # Static frontend files
│ ├── index.html
│ ├── style.css
│ └── main.js
├── server.js # Backend API
├── .env # Environment variables
├── package.json
└── README.md
🖼 How It Works
User uploads a vehicle image.

Backend sends the image to Azure Custom Vision Prediction API.

API returns the predicted vehicle type and probability.

Frontend displays the results.

🚀 Deployment
You can deploy to:

Azure App Service

Heroku

Vercel (backend & frontend split)

Any Node.js hosting service

⚠️ Troubleshooting
NotFoundIteration

Ensure your .env file’s iteration name matches exactly with the published iteration in Azure.

Copy the URL directly from the Azure Prediction URL popup.

ERR_MODULE_NOT_FOUND: node-fetch

bash
Copy
Edit
npm install node-fetch
📜 License
MIT License – Free to use and modify.
