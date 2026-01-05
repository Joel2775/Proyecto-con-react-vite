import { BrowserRouter, Routes, Route } from "react-router-dom"
import Index from "./pages"
import Create from "./pages/Create"
import View from "./pages/view"
import Store from "./store/store"

function App() {
  return (
    <Store>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/create" element={<Create />} />
          <Route path="/view/:bookID" element={<View />} />
        </Routes>
      </BrowserRouter>
    </Store>
  )
}

export default App
