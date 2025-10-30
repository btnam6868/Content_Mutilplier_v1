-- Schema cho bảng ideas
-- Lưu trữ các ý tưởng content được sinh ra bởi AI

CREATE TABLE IF NOT EXISTS ideas (
  id SERIAL PRIMARY KEY,
  persona VARCHAR(255) NOT NULL,
  industry VARCHAR(255) NOT NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT NOT NULL,
  rationale TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index để tìm kiếm nhanh theo persona và industry
CREATE INDEX IF NOT EXISTS idx_ideas_persona ON ideas(persona);
CREATE INDEX IF NOT EXISTS idx_ideas_industry ON ideas(industry);
CREATE INDEX IF NOT EXISTS idx_ideas_created_at ON ideas(created_at DESC);

-- Comments giải thích các trường
COMMENT ON TABLE ideas IS 'Lưu trữ các ý tưởng content được AI sinh ra';
COMMENT ON COLUMN ideas.persona IS 'Đối tượng mục tiêu (ví dụ: CEO, marketer, developer)';
COMMENT ON COLUMN ideas.industry IS 'Ngành nghề (ví dụ: tech, finance, healthcare)';
COMMENT ON COLUMN ideas.title IS 'Tiêu đề của ý tưởng content';
COMMENT ON COLUMN ideas.description IS 'Mô tả chi tiết về ý tưởng';
COMMENT ON COLUMN ideas.rationale IS 'Lý do tại sao ý tưởng này phù hợp';
