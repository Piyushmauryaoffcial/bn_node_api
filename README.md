
# Hindu Baby Name API (Phase 1 + Phase 2)

## Features Implemented
Phase 1:
- Alphabet filter
- Gender filter
- Category (modern/traditional)
- Meaning search
- Top 10 / 20
- Random name

Phase 2:
- Year based (2026)
- Rashi based
- Month wise (Bhagyashali)

## Run Project
1. npm install
2. copy .env.example .env
3. npm run dev

## APIs
GET /api/v1/names
GET /api/v1/names?gender=boy&letter=A
GET /api/v1/names?category=modern
GET /api/v1/names?year=2026
GET /api/v1/names?rashi=mesh
GET /api/v1/names?birthMonth=march
GET /api/v1/names/top?limit=10
GET /api/v1/names/random
POST /api/v1/names
