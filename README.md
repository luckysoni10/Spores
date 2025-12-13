
# NASA Space Bio Chat

A futuristic, responsive chat interface for NASA Space Biology research powered by n8n webhooks.

## Features

- 🚀 **Futuristic Design**: Glassmorphism UI with starfield parallax background
- 💬 **Live Chat**: Real-time conversation with NASA Space Biology AI
- 🔗 **Source Links**: Automatic parsing and display of research sources
- 📱 **Responsive**: Mobile-first design with desktop enhancements
- ♿ **Accessible**: Full keyboard navigation and screen reader support
- ⚡ **Performance**: Optimized for 95+ Lighthouse score

## Quick Start

### Development

1. **Clone and install**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Configure environment**:
   \`\`\`bash
   cp .env.example .env.local
   # Edit NEXT_PUBLIC_N8N_WEBHOOK_URL if needed
   \`\`\`

3. **Run development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open** [http://localhost:3000](http://localhost:3000)

### Production Build

\`\`\`bash
npm run build
npm start
\`\`\`

## Environment Configuration

### Required Variables

- `NEXT_PUBLIC_N8N_WEBHOOK_URL`: n8n webhook endpoint for NASA queries

### Webhook Configuration

The app expects your n8n webhook to:
- Accept POST requests with JSON body: `{ "q": "user_question" }`
- Return JSON response: `{ "answer": "response_text_with_optional_sources" }`
- Handle "Sources:" section parsing automatically

### Staging/Production Setup

1. **Update webhook URL** in your environment:
   \`\`\`bash
   # Staging
   NEXT_PUBLIC_N8N_WEBHOOK_URL="https://your-staging-n8n.com/webhook/nasa-qna"
   
   # Production  
   NEXT_PUBLIC_N8N_WEBHOOK_URL="https://your-prod-n8n.com/webhook/nasa-qna"
   \`\`\`

2. **Deploy** to your preferred platform (Vercel, Netlify, etc.)

## Architecture

### Key Components

- **StarfieldBackground**: WebGL-accelerated particle system
- **ChatMessage**: Markdown-enabled message bubbles with source parsing
- **EmptyState**: Interactive suggestion chips for new conversations
- **API Layer**: Robust error handling with retry logic

### Performance Features

- Lazy-loaded starfield animation
- Optimized bundle splitting
- Service worker for shell caching
- Reduced motion support
- Sub-120KB JavaScript bundle

### Accessibility

- ARIA live regions for chat updates
- Full keyboard navigation
- High contrast mode support
- Screen reader optimized markup

## API Integration

The chat interface integrates with n8n webhooks following this contract:

\`\`\`typescript
// Request
POST /webhook/nasa-qna
Content-Type: application/json
{ "q": "How do plants grow in space?" }

// Response
{
  "answer": "Plants in space face unique challenges...\n\nSources:\nhttps://nasa.gov/research/plant-biology\nhttps://osdr.nasa.gov/datasets"
}
\`\`\`

Sources are automatically parsed from the "Sources:" section and displayed as interactive chips with favicons.

## Customization

### Styling

The app uses a custom design system with CSS variables in `globals.css`:
- Primary: Cyan (#22D3EE)
- Secondary: Violet (#8B5CF6)  
- Accent: Lime (#A3E635)
- Background: Deep space gradient

### Fonts

- **Headings**: Space Grotesk (futuristic, technical)
- **Body**: Inter (readable, modern)

Both fonts are optimized with `font-display: swap` for performance.

## Deployment

### Vercel (Recommended)

\`\`\`bash
npm run build
vercel --prod
\`\`\`

### Other Platforms

The app is a standard Next.js application and can be deployed to any platform supporting Node.js or static hosting.

## Troubleshooting

### Common Issues

1. **Webhook timeouts**: Check n8n endpoint availability and increase timeout if needed
2. **CORS errors**: Ensure n8n webhook allows your domain origin
3. **Source parsing**: Verify "Sources:" format matches expected pattern
4. **Performance**: Enable GPU acceleration in browser settings for optimal starfield rendering

### Debug Mode

Enable console logging by opening browser DevTools. The app logs:
- `qa_submit`: Question submission events
- `qa_success`: Successful responses with latency
- `qa_error`: Error details and timing

## License

MIT License - feel free to adapt for your NASA research projects!
