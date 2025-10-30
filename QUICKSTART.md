# Quick Start Guide

Hướng dẫn nhanh để chạy project trong 5 phút.

## Prerequisites

- Node.js 18+ đã cài đặt
- PostgreSQL đã cài đặt và đang chạy
- 1 AI API key (OpenAI/Anthropic/Gemini/Deepseek)

## Step 1: Setup Database (2 phút)

```bash
# Tạo database
sudo -u postgres psql -c "CREATE DATABASE content_multiplier;"
sudo -u postgres psql -c "CREATE USER dbuser WITH PASSWORD 'dbpass123';"
sudo -u postgres psql -c "GRANT ALL PRIVILEGES ON DATABASE content_multiplier TO dbuser;"
```

## Step 2: Setup Backend (2 phút)

```bash
cd backend

# Install dependencies
npm install

# Tạo .env file
cat > .env << EOF
PORT=3001
HOST=0.0.0.0
DATABASE_URL=postgresql://dbuser:dbpass123@localhost:5432/content_multiplier
OPENAI_API_KEY=your-api-key-here
DEFAULT_MODEL=gpt-4o-mini
DEFAULT_TEMPERATURE=0.7
EOF

# QUAN TRỌNG: Thay your-api-key-here bằng API key thật của bạn
nano .env  # Hoặc dùng editor khác

# Chạy migration
npm run db:migrate

# Start backend
npm run dev
```

Backend chạy tại: http://localhost:3001

## Step 3: Setup Frontend (1 phút)

Mở terminal mới:

```bash
cd frontend

# Install dependencies
npm install

# Tạo .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local

# Start frontend
npm run dev
```

Frontend chạy tại: http://localhost:3000

## Step 4: Test (30 giây)

1. Mở browser: http://localhost:3000
2. Nhập:
   - Persona: `CEO`
   - Industry: `Technology`
3. Click "Generate Ideas"
4. Đợi 5-10 giây
5. Xem 10 ý tưởng được tạo!

## Troubleshooting

**Backend không start:**
```bash
# Check PostgreSQL
sudo service postgresql status
sudo service postgresql start

# Check database connection
psql -U dbuser -d content_multiplier
```

**Frontend gặp lỗi CORS:**
- Đảm bảo backend đang chạy
- Check `NEXT_PUBLIC_API_URL` trong `.env.local`

**API key không hoạt động:**
- Kiểm tra API key trong `.env` có đúng không
- Restart backend sau khi sửa `.env`

## Các Models khả dụng

### OpenAI
- `gpt-4o-mini` (rẻ, nhanh) ✅ Recommended
- `gpt-4o` (đắt, thông minh hơn)
- `gpt-4-turbo`

### Anthropic
- `claude-3-5-sonnet-20241022` ✅ Recommended
- `claude-3-opus-20240229`

### Google Gemini
- `gemini-1.5-flash` (rẻ, nhanh) ✅ Recommended
- `gemini-1.5-pro`

### Deepseek
- `deepseek-chat` ✅ Recommended
- `deepseek-coder`

## Next Steps

- Đọc README.md đầy đủ để hiểu kiến trúc
- Thử các AI providers khác nhau
- Customize prompt trong `backend/src/services/idea-generator.ts`
- Thêm fields vào schema trong `backend/src/database/schema.sql`

Happy coding! 🚀
