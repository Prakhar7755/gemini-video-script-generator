# AI Video Script Generator

A modern React application that leverages the power of Google's Gemini AI to generate engaging video scripts in seconds.

***Live deployment*** at https://video-script-generator-rho.vercel.app/

## Features

- 🤖 **AI-Powered Generation**: Uses Google's Gemini model (`gemini-3-flash-preview`) to create detailed video scripts.
- 📝 **Markdown Support**: Renders the generated script with proper formatting using `react-markdown`.
- 💾 **Export Options**: Download your scripts as `.txt` or `.md` files.
- 🎨 **Modern UI**: Built with Tailwind CSS for a responsive and beautiful dark-mode interface.

## Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (`@google/genai`)
- **Markdown Rendering**: React Markdown

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- A Google Gemini API Key. You can get one from Google AI Studio.

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ai-video-script-generator
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Environment Variables**

   Create a `.env` file in the root directory and add your Gemini API key:

   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open your browser and navigate to `http://localhost:5173`.

## Usage

1. Enter a topic or description for your video in the text area.
2. Click the **Generate Script** button.
3. View the generated script or download it using the provided buttons.
