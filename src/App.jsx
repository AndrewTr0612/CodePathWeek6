import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import styled from '@emotion/styled'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import CityDetail from './components/CityDetail'

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 2rem;
`

const Layout = styled.div`
  display: flex;
  gap: 2rem;
  max-width: 1600px;
  margin: 0 auto;

  @media (max-width: 968px) {
    flex-direction: column;
  }
`

function App() {
  return (
    <Router>
      <Container>
        <Layout>
          <Sidebar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/city/:id" element={<CityDetail />} />
          </Routes>
        </Layout>
      </Container>
    </Router>
  )
}

export default App
