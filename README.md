# Content Multiplier V1

**Dự án sinh ý tưởng content tự động bằng AI**

Ứng dụng web full-stack cho phép bạn tạo 10 ý tưởng content dựa trên persona và industry bằng các AI providers như OpenAI, Anthropic (Claude), Google Gemini, và Deepseek.

## Tech Stack

### Backend
- **Fastify** - Web framework nhanh và hiệu quả
- **TypeScript** - Type-safe code
- **PostgreSQL** - Database lưu trữ ideas
- **OpenAI SDK** - Tích hợp GPT models
- **Anthropic SDK** - Tích hợp Claude models
- **Google Generative AI** - Tích hợp Gemini models
- **AJV** - JSON schema validation
- **Retry Logic** - Exponential backoff cho API calls

### Frontend
- **Next.js 15** - React framework với App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first CSS framework
- **React Hooks** - State management

## Tính năng chính

✅ **Multi-Provider AI Support**
- OpenAI (GPT-4, GPT-4o-mini, o1, etc.)
- Anthropic (Claude 3.5 Sonnet, Claude 3 Opus, etc.)
- Google Gemini (Gemini 1.5 Pro, Flash, etc.)
- Deepseek (Deepseek Chat, Coder, etc.)

✅ **Intelligent Retry Logic**
- Tự động retry khi JSON không hợp lệ
- Exponential backoff: 1s → 2s → 4s
- Tối đa 3 lần retry

✅ **JSON Schema Validation**
- Validate response từ LLM bằng AJV
- Đảm bảo đúng format: 10 ideas với title, description, rationale

✅ **Modern UI/UX**
- Responsive design
- Loading states với spinner
- Error handling với alerts
- Smooth scrolling đến kết quả

## Cấu trúc dự án

```
Content_Mutilplier_v1/
├── backend/
│   ├── src/
│   │   ├── database/
│   │   │   ├── db.ts              # Database connection và queries
│   │   │   ├── migrate.ts         # Migration script
│   │   │   └── schema.sql         # PostgreSQL schema
│   │   ├── routes/
│   │   │   └── ideas.ts           # API routes cho ideas
│   │   ├── services/
│   │   │   ├── llm-client.ts      # Multi-provider LLM client
│   │   │   └── idea-generator.ts  # Idea generation service
│   │   ├── types/
│   │   │   └── index.ts           # TypeScript types
│   │   ├── utils/
│   │   │   ├── validator.ts       # AJV validation
│   │   │   └── retry.ts           # Retry with exponential backoff
│   │   └── server.ts              # Main Fastify server
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── app/
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx               # Main page
│   │   └── globals.css            # Global styles
│   ├── components/
│   │   ├── IdeaForm.tsx           # Form component
│   │   ├── IdeaCard.tsx           # Single idea card
│   │   ├── IdeaList.tsx           # List of ideas
│   │   └── ErrorAlert.tsx         # Error alert component
│   ├── lib/
│   │   ├── api.ts                 # API client
│   │   └── types.ts               # TypeScript types
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── .env.local.example
│
└── README.md
```

## Cài đặt và chạy

### Yêu cầu hệ thống

- Node.js 18+
- PostgreSQL 14+
- npm hoặc yarn
- Ít nhất 1 API key từ: OpenAI, Anthropic, Google, hoặc Deepseek

### 1. Setup Database

```bash
# Cài đặt PostgreSQL (nếu chưa có)
# Ubuntu/Debian:
sudo apt install postgresql postgresql-contrib

# macOS (với Homebrew):
brew install postgresql@14

# Khởi động PostgreSQL
sudo service postgresql start  # Ubuntu/Debian
brew services start postgresql@14  # macOS

# Tạo database
sudo -u postgres psql
CREATE DATABASE content_multiplier;
CREATE USER your_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE content_multiplier TO your_user;
\q
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy và config .env
cp .env.example .env
nano .env  # Hoặc dùng editor khác

# Cấu hình .env:
PORT=3001
HOST=0.0.0.0
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/content_multiplier

# Thêm ít nhất 1 API key:
OPENAI_API_KEY=sk-...
# ANTHROPIC_API_KEY=sk-ant-...
# GEMINI_API_KEY=...
# DEEPSEEK_API_KEY=...

DEFAULT_MODEL=gpt-4o-mini
DEFAULT_TEMPERATURE=0.7

# Chạy migration để tạo bảng
npm run db:migrate

# Start backend server
npm run dev
```

Backend sẽ chạy tại: `http://localhost:3001`

### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Copy và config .env.local
cp .env.local.example .env.local
nano .env.local

# Cấu hình .env.local:
NEXT_PUBLIC_API_URL=http://localhost:3001

# Start frontend server
npm run dev
```

Frontend sẽ chạy tại: `http://localhost:3000`

### 4. Sử dụng

1. Mở browser và truy cập `http://localhost:3000`
2. Nhập **Persona** (ví dụ: "CEO", "Marketer", "Developer")
3. Nhập **Industry** (ví dụ: "Technology", "Finance", "Healthcare")
4. Click **Generate Ideas**
5. Đợi 5-15 giây để AI tạo ý tưởng
6. Xem 10 ý tưởng content được tạo ra

## API Endpoints

### POST `/api/ideas/generate`

Generate 10 content ideas

**Request Body:**
```json
{
  "persona": "CEO",
  "industry": "Technology",
  "model": "gpt-4o-mini",  // Optional
  "temperature": 0.7        // Optional
}
```

**Response:**
```json
{
  "success": true,
  "ideas": [
    {
      "id": 1,
      "persona": "CEO",
      "industry": "Technology",
      "title": "How AI is Transforming Business Operations",
      "description": "A comprehensive guide on implementing AI...",
      "rationale": "CEOs in tech need to understand AI trends...",
      "created_at": "2025-10-30T10:00:00Z"
    }
    // ... 9 more ideas
  ],
  "message": "Successfully generated 10 ideas"
}
```

### GET `/api/ideas`

Lấy ideas đã lưu (có thể filter)

**Query Parameters:**
- `persona` (optional)
- `industry` (optional)

**Response:**
```json
{
  "success": true,
  "ideas": [...],
  "count": 10
}
```

### GET `/api/ideas/providers`

Lấy danh sách AI providers có sẵn

**Response:**
```json
{
  "success": true,
  "providers": ["openai", "anthropic", "gemini"],
  "message": "3 provider(s) available"
}
```

### GET `/health`

Health check endpoint

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-10-30T10:00:00Z",
  "uptime": 3600.5
}
```

## Cách hoạt động

### Flow của hệ thống

1. **User nhập form** → Frontend gửi request đến backend
2. **Backend nhận request** → Tạo prompt template
3. **LLMClient gọi AI provider** → Gửi prompt đến OpenAI/Anthropic/Gemini/Deepseek
4. **AI trả về response** → Parse JSON từ response
5. **Validate với AJV** → Kiểm tra format có đúng không
   - ✅ Nếu hợp lệ → Lưu vào database
   - ❌ Nếu sai → Retry tối đa 3 lần với exponential backoff
6. **Return response** → Frontend hiển thị 10 ý tưởng

### Retry Logic

```
Attempt 1: Call API → Invalid JSON → Wait 1s
Attempt 2: Call API → Invalid JSON → Wait 2s
Attempt 3: Call API → Invalid JSON → Wait 4s
Attempt 4: Call API → Valid JSON ✅ → Save to DB
```

### Validation Schema

```typescript
{
  ideas: [
    {
      title: string (required),
      description: string (required),
      rationale: string (required)
    }
    // Exactly 10 items
  ]
}
```

## Troubleshooting

### Backend không start được

**Lỗi: Database connection failed**
- Kiểm tra PostgreSQL đã chạy: `sudo service postgresql status`
- Kiểm tra `DATABASE_URL` trong `.env` đúng chưa
- Test connection: `psql -U your_user -d content_multiplier`

**Lỗi: No API key configured**
- Đảm bảo có ít nhất 1 API key trong `.env`
- Restart backend sau khi thay đổi `.env`

### Frontend không gọi được API

**Lỗi: Failed to fetch**
- Kiểm tra backend đã chạy: `curl http://localhost:3001/health`
- Kiểm tra `NEXT_PUBLIC_API_URL` trong `.env.local`
- Kiểm tra CORS settings

### AI trả về JSON sai format

- Hệ thống sẽ tự động retry 3 lần
- Nếu vẫn lỗi, thử đổi sang model khác
- Giảm `temperature` xuống 0.3-0.5 để response ổn định hơn

## Tips cho người mới học

### Backend Architecture

- **server.ts**: Entry point, khởi tạo Fastify server
- **routes/ideas.ts**: Định nghĩa API endpoints
- **services/llm-client.ts**: Class quản lý calls đến AI providers
- **services/idea-generator.ts**: Business logic cho idea generation
- **database/db.ts**: Database queries và connection
- **utils/validator.ts**: Validate JSON với AJV
- **utils/retry.ts**: Retry logic với exponential backoff

### Frontend Architecture

- **app/page.tsx**: Main page component (server hoặc client component)
- **components/**: Reusable UI components
- **lib/api.ts**: API client functions
- **lib/types.ts**: TypeScript type definitions

### Best Practices

1. **Luôn validate input** từ user và AI
2. **Handle errors gracefully** với try-catch
3. **Sử dụng TypeScript** để tránh bugs
4. **Retry cho API calls** không ổn định
5. **Log everything** để debug dễ dàng

## License

MIT

## Author

Content Multiplier Team

---

💡 **Happy coding!** Nếu gặp vấn đề, check logs và error messages carefully
