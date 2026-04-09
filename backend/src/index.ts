import cors from 'cors'
import express from 'express'

type AnalysisResult = {
  detections: Array<{
    label: string
    confidence: number
    bbox: {
      x: number
      y: number
      width: number
      height: number
    }
  }>
  sceneDescription: string
}

const app = express()
const PORT = Number(process.env.PORT ?? 4000)

app.use(cors())
app.use(express.json({ limit: '10mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/analyze', (req, res) => {
  const image = req.body?.image
  if (typeof image !== 'string' || image.length === 0) {
    res.status(400).json({ error: 'Missing image in request body.' })
    return
  }

  const result: AnalysisResult = {
    detections: [
      {
        label: 'Person',
        confidence: 0.94,
        bbox: { x: 0.1, y: 0.14, width: 0.25, height: 0.65 },
      },
      {
        label: 'Backpack',
        confidence: 0.87,
        bbox: { x: 0.32, y: 0.42, width: 0.18, height: 0.3 },
      },
      {
        label: 'Bicycle',
        confidence: 0.91,
        bbox: { x: 0.5, y: 0.34, width: 0.4, height: 0.46 },
      },
    ],
    sceneDescription:
      'A person with a backpack stands near a bicycle on a city sidewalk with buildings in the background.',
  }

  res.json(result)
})

app.listen(PORT, () => {
  console.log(`Mock analysis API running on http://localhost:${PORT}`)
})
