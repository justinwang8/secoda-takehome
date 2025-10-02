import { Suspense } from 'react'
import './App.css'
import EditorPage from './pages/EditorPage'

function App() {
  return (
    <div className="w-full h-screen">
      <Suspense fallback={<p>Loading post...</p>}>
        <EditorPage />
      </Suspense>
    </div>
  )
}

export default App
