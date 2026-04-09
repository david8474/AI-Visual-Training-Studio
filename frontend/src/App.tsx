import { useMemo, useState, type ChangeEvent } from 'react'

type BBox = {
  x: number
  y: number
  width: number
  height: number
}

type Detection = {
  label: string
  confidence: number
  bbox: BBox
}

type AnalysisResponse = {
  detections: Detection[]
  sceneDescription: string
}

type FilterType = 'none' | 'grayscale' | 'blur' | 'edge'

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000'

function App() {
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [detections, setDetections] = useState<Detection[]>([])
  const [sceneDescription, setSceneDescription] = useState<string>('')
  const [activeFilter, setActiveFilter] = useState<FilterType>('none')

  const imageClassName = useMemo(() => {
    switch (activeFilter) {
      case 'grayscale':
        return 'preview-image filter-grayscale'
      case 'blur':
        return 'preview-image filter-blur'
      case 'edge':
        return 'preview-image filter-edge'
      default:
        return 'preview-image'
    }
  }, [activeFilter])

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setImagePreview(reader.result as string)
      setDetections([])
      setSceneDescription('')
    }
    reader.readAsDataURL(file)
  }

  const runAnalysis = async () => {
    if (!imagePreview) {
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch(`${API_BASE}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ image: imagePreview }),
      })

      if (!response.ok) {
        throw new Error('Analysis request failed')
      }

      const data = (await response.json()) as AnalysisResponse
      setDetections(data.detections)
      setSceneDescription(data.sceneDescription)
    } catch (error) {
      console.error(error)
      setSceneDescription('Failed to run analysis. Check backend server status.')
      setDetections([])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="app-shell">
      <h1>AI Visual Training Studio (MVP)</h1>

      <section className="controls">
        <label className="upload-label" htmlFor="imageUpload">
          Upload Image
        </label>
        <input
          id="imageUpload"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
        />

        <div className="filter-row">
          <button
            type="button"
            className={activeFilter === 'grayscale' ? 'active-filter' : ''}
            onClick={() => setActiveFilter('grayscale')}
          >
            Grayscale
          </button>
          <button
            type="button"
            className={activeFilter === 'blur' ? 'active-filter' : ''}
            onClick={() => setActiveFilter('blur')}
          >
            Blur
          </button>
          <button
            type="button"
            className={activeFilter === 'edge' ? 'active-filter' : ''}
            onClick={() => setActiveFilter('edge')}
          >
            Edge
          </button>
        </div>

        <button type="button" onClick={runAnalysis} disabled={!imagePreview || isLoading}>
          {isLoading ? 'Running...' : 'Run Analysis'}
        </button>
      </section>

      <section className="preview-panel">
        {imagePreview ? (
          <div className="image-canvas">
            <img src={imagePreview} alt="Uploaded preview" className={imageClassName} />
            {detections.map((detection, index) => (
              <div
                key={`${detection.label}-${index}`}
                className="bbox"
                style={{
                  left: `${detection.bbox.x * 100}%`,
                  top: `${detection.bbox.y * 100}%`,
                  width: `${detection.bbox.width * 100}%`,
                  height: `${detection.bbox.height * 100}%`,
                }}
              >
                <span>
                  {detection.label} ({Math.round(detection.confidence * 100)}%)
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="placeholder">Upload an image to begin.</p>
        )}
      </section>

      <section className="results">
        <h2>Scene Description</h2>
        <p>{sceneDescription || 'No analysis yet.'}</p>
      </section>
    </main>
  )
}

export default App
