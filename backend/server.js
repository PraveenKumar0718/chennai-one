import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { createClient } from '@supabase/supabase-js'

dotenv.config()
console.log("Supabase URL loaded:", !!process.env.SUPABASE_URL)
console.log("Supabase key loaded:", !!process.env.SUPABASE_KEY)
const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

const supabase = process.env.SUPABASE_URL && process.env.SUPABASE_KEY
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY)
  : null

app.get('/', (_req, res) => res.send('Chennai One API is running'))
app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'Backend connected successfully' }))

app.get('/api/places', async (_req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Configure Supabase environment variables in backend/.env' })
  const { data, error } = await supabase.from('places').select('*').order('name')
  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

const port = process.env.PORT || 5000
app.listen(port, () => console.log(`Chennai One backend running at http://localhost:${port}`))
