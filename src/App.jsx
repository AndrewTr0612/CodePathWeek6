import { useState, useEffect } from 'react'
import styled from '@emotion/styled'
import { weatherData } from './data/weatherData'

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  padding: 2rem;
`

const Header = styled.header`
  text-align: center;
  margin-bottom: 2rem;
`

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 0.5rem;
  color: #fff;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
`

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.9);
`

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
  }
`

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #fff;
`

const FiltersContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
`

const SearchBar = styled.input`
  flex: 1;
  min-width: 250px;
  padding: 1rem 1.5rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  color: #fff;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.5);
    background: rgba(255, 255, 255, 0.25);
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }
`

const FilterSelect = styled.select`
  padding: 1rem 1.5rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
  min-width: 200px;

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.5);
    background: rgba(255, 255, 255, 0.25);
  }

  option {
    background: #667eea;
    color: #fff;
  }
`

const DashboardGrid = styled.div`
  display: grid;
  gap: 1rem;
`

const CatRow = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 1.5rem;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  }
`

const CatImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`

const CatInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const CatName = styled.h3`
  font-size: 1.5rem;
  margin: 0;
  color: #fff;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
`

const CatDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.5rem;
  margin-top: 0.5rem;
`

const DetailItem = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`

const DetailLabel = styled.span`
  color: rgba(255, 255, 255, 0.8);
  font-weight: 600;
  font-size: 0.9rem;
`

const DetailValue = styled.span`
  color: #fff;
  font-size: 0.95rem;
`

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.2rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`

function App() {
  const [cities, setCities] = useState([])
  const [filteredCities, setFilteredCities] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [originFilter, setOriginFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  // Simulate API call with useEffect and async/await
  useEffect(() => {
    const fetchWeatherData = async () => {
      setLoading(true)
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      setCities(weatherData)
      setFilteredCities(weatherData)
      setLoading(false)
    }

    fetchWeatherData()
  }, [])

  // Filter weather data based on search and origin
  useEffect(() => {
    let result = cities

    // Apply search filter
    if (searchQuery) {
      result = result.filter(city =>
        city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.temperature.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.climate.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply origin filter
    if (originFilter !== 'all') {
      result = result.filter(city => city.origin === originFilter)
    }

    setFilteredCities(result)
  }, [searchQuery, originFilter, cities])

  // Calculate summary statistics
  const totalCities = cities.length
  
  const averageTemp = cities.length > 0 
    ? (cities.reduce((sum, city) => {
        const temp = city.temperature.split('-')[0].trim().replace('°F', '')
        return sum + parseFloat(temp)
      }, 0) / cities.length).toFixed(1)
    : 0

  const uniqueOrigins = [...new Set(cities.map(city => city.origin))].length

  // Get unique origins for filter
  const origins = ['all', ...new Set(cities.map(city => city.origin))].sort()

  if (loading) {
    return (
      <Container>
        <Header>
          <Title>🌤️ Loading Weather Dashboard...</Title>
          <Subtitle>Gathering forecast data...</Subtitle>
        </Header>
      </Container>
    )
  }

  return (
    <Container>
      <Header>
        <Title>
          🌤️ Global Weather Dashboard
        </Title>
        <Subtitle>Explore climate conditions across 25 cities worldwide</Subtitle>
      </Header>

      {/* Summary Statistics */}
      <StatsContainer>
        <StatCard>
          <StatLabel>📊 Total Cities</StatLabel>
          <StatValue>{totalCities}</StatValue>
        </StatCard>
        <StatCard>
          <StatLabel>🌡️ Avg Min Temp</StatLabel>
          <StatValue>{averageTemp}°F</StatValue>
        </StatCard>
        <StatCard>
          <StatLabel>🌍 Countries</StatLabel>
          <StatValue>{uniqueOrigins}</StatValue>
        </StatCard>
      </StatsContainer>

      {/* Search and Filter */}
      <FiltersContainer>
        <SearchBar
          type="text"
          placeholder="🔍 Search by city, country, temperature, or climate..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <FilterSelect
          value={originFilter}
          onChange={(e) => setOriginFilter(e.target.value)}
        >
          <option value="all">🌐 All Countries</option>
          {origins.slice(1).map(origin => (
            <option key={origin} value={origin}>{origin}</option>
          ))}
        </FilterSelect>
      </FiltersContainer>

      {/* Dashboard Grid */}
      <DashboardGrid>
        {filteredCities.length > 0 ? (
          filteredCities.map(city => (
            <CatRow key={city.id}>
              <CatImage src={city.image} alt={city.name} />
              <CatInfo>
                <CatName>{city.name}</CatName>
                <CatDetails>
                  <DetailItem>
                    <DetailLabel>📍 Country:</DetailLabel>
                    <DetailValue>{city.origin}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>🌡️ Temperature:</DetailLabel>
                    <DetailValue>{city.temperature}</DetailValue>
                  </DetailItem>
                  <DetailItem>
                    <DetailLabel>🌤️ Climate:</DetailLabel>
                    <DetailValue>{city.climate}</DetailValue>
                  </DetailItem>
                </CatDetails>
              </CatInfo>
            </CatRow>
          ))
        ) : (
          <NoResults>
            ☁️ No cities found matching your criteria. Try adjusting your filters.
          </NoResults>
        )}
      </DashboardGrid>
    </Container>
  )
}

export default App
