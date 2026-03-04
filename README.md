# I'm Probably Wrong — Writing Studio

An AI-powered writing studio for drafting, editing, and managing blog posts, tweets, and short stories. Built with Next.js, SQLite, and OpenAI.

## Features (in progress)

- Kanban board for managing writing projects across stages
- Split-pane editor + AI chat interface
- Voice capture for quick idea logging (Whisper transcription)
- Smart AI routing (chat vs. direct editing)
- Version history with restore
- Track changes with accept/reject
- Style guide that informs all AI output
- Content type awareness (tweet, essay, short story, etc.)

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **SQLite** via Prisma ORM + libSQL adapter
- **Tiptap** rich text editor
- **Tailwind CSS** + shadcn/ui
- **OpenAI GPT-5.2** for AI writing assistance

## Getting Started

```bash
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
```

Create a `.env` file with:

```
DATABASE_URL="file:./dev.db"
OPENAI_API_KEY="your-key-here"
```

## License

Private
