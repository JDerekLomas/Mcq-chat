# MCQ Chatbot

An interactive chatbot powered by Claude AI that can generate multiple-choice questions and respond to user selections.

## Features

- Interactive chat interface with Claude AI
- Automatic MCQ option detection and rendering
- Clickable multiple-choice options that trigger LLM responses
- Beautiful, responsive UI with dark mode support
- Built with Next.js 14 and TypeScript
- Easy deployment to Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An Anthropic API key (get one at https://console.anthropic.com/)

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Mcq-chat
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Add your Anthropic API key to `.env.local`:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. Type a message or question in the chat input
2. The chatbot responds using Claude AI
3. If the response contains multiple-choice options (detected automatically), they appear as clickable buttons
4. Click any option to send it to the LLM and get a response
5. Continue the conversation naturally!

### MCQ Format

The chatbot automatically detects multiple-choice options in various formats:
- `A) Option text`
- `1. Option text`
- `- Option text`
- `* Option text`

## Deployment to Vercel

### Method 1: Deploy with Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and add your `ANTHROPIC_API_KEY` as an environment variable when prompted.

### Method 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/dashboard)
3. Click "Add New Project"
4. Import your GitHub repository
5. Add environment variable:
   - Key: `ANTHROPIC_API_KEY`
   - Value: Your Anthropic API key
6. Click "Deploy"

Your chatbot will be live in minutes!

## Project Structure

```
Mcq-chat/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # API route for LLM integration
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   └── Chat.tsx              # Main chat component
├── .env.example              # Example environment variables
├── .gitignore
├── next.config.js
├── package.json
├── README.md
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json               # Vercel configuration
```

## Technologies Used

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Anthropic Claude API](https://www.anthropic.com/) - LLM backend
- [Vercel](https://vercel.com/) - Deployment platform

## Customization

### Change the AI Model

Edit `app/api/chat/route.ts` and modify the model parameter:

```typescript
const response = await anthropic.messages.create({
  model: "claude-3-5-sonnet-20241022", // Change this
  max_tokens: 1024,
  messages: conversationMessages,
});
```

Available models:
- `claude-3-5-sonnet-20241022` (recommended, most capable)
- `claude-3-opus-20240229` (most intelligent)
- `claude-3-sonnet-20240229` (balanced)
- `claude-3-haiku-20240307` (fastest)

### Customize the UI

The chat interface is built with Tailwind CSS. Edit `components/Chat.tsx` to customize colors, layout, and styling.

## Troubleshooting

### API Key Issues

If you see "Error: Please make sure your ANTHROPIC_API_KEY is set":
1. Check that `.env.local` exists and contains your API key
2. Restart the development server
3. For Vercel deployment, ensure the environment variable is set in your project settings

### Build Errors

If you encounter build errors:
```bash
rm -rf .next node_modules
npm install
npm run build
```

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.
