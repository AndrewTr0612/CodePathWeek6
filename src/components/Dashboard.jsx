import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from '@emotion/styled'
import { weatherData } from '../data/weatherData'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const DashboardContainer = styled.div`
  flex: 1;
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

const InsightSection = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 1.5rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`

const InsightTitle = styled.h2`
  font-size: 1.5rem;
  color: #fff;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const InsightText = styled.p`
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 0.5rem;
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

const ChartsSection = styled.div`
  margin-bottom: 2rem;
`

const ChartControls = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
`

const ChartToggleButton = styled.button`
  padding: 0.75rem 1.5rem;
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.15)'};
  backdrop-filter: blur(10px);
  border: 1px solid ${props => props.$active ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 50px;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-2px);
  }
`

const ChartContainer = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  padding: 2rem;
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 1.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`

const ChartTitle = styled.h3`
  color: #fff;
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  text-align: center;
`

const ChartDescription = styled.p`
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
  text-align: center;
  font-style: italic;
`

const DashboardGrid = styled.div`
  display: grid;
  gap: 1rem;
`

const CityCard = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 1.5rem;
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 1.5rem;
  transition: all 0.2s;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  cursor: pointer;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
    background: rgba(255, 255, 255, 0.2);
  }
`

const CityImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`

const CityInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const CityName = styled.h3`
  font-size: 1.5rem;
  margin: 0;
  color: #fff;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
`

const CityDetails = styled.div`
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

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b', '#fa709a', '#fee140', '#30cfd0']

function Dashboard() {
  const navigate = useNavigate()
  const [cities, setCities] = useState([])
  const [filteredCities, setFilteredCities] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [originFilter, setOriginFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [showClimateChart, setShowClimateChart] = useState(true)
  const [showCountryChart, setShowCountryChart] = useState(true)

  useEffect(() => {
    const fetchWeatherData = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 500))
      setCities(weatherData)
      setFilteredCities(weatherData)
      setLoading(false)
    }

    fetchWeatherData()
  }, [])

  useEffect(() => {
    let result = cities

    if (searchQuery) {
      result = result.filter(city =>
        city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.temperature.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.climate.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (originFilter !== 'all') {
      result = result.filter(city => city.origin === originFilter)
    }

    setFilteredCities(result)
  }, [searchQuery, originFilter, cities])

  const totalCities = cities.length
  const averageTemp = cities.length > 0 
    ? (cities.reduce((sum, city) => {
        const temp = city.temperature.split('-')[0].trim().replace('°F', '')
        return sum + parseFloat(temp)
      }, 0) / cities.length).toFixed(1)
    : 0
  const uniqueOrigins = [...new Set(cities.map(city => city.origin))].length

  const origins = ['all', ...new Set(cities.map(city => city.origin))].sort()

  // Prepare data for climate chart
  const climateData = cities.reduce((acc, city) => {
    const existing = acc.find(item => item.climate === city.climate)
    if (existing) {
      existing.count += 1
      const tempMin = parseFloat(city.temperature.split('-')[0].trim().replace('°F', ''))
      existing.avgTemp = ((existing.avgTemp * (existing.count - 1)) + tempMin) / existing.count
    } else {
      const tempMin = parseFloat(city.temperature.split('-')[0].trim().replace('°F', ''))
      acc.push({ climate: city.climate, count: 1, avgTemp: tempMin })
    }
    return acc
  }, [])

  // Prepare data for country chart
  const countryData = cities.reduce((acc, city) => {
    const existing = acc.find(item => item.country === city.origin)
    if (existing) {
      existing.cities += 1
    } else {
      acc.push({ country: city.origin, cities: 1 })
    }
    return acc
  }, []).sort((a, b) => b.cities - a.cities).slice(0, 8)

  const handleCityClick = (cityId) => {
    navigate(`/city/${cityId}`)
  }

  if (loading) {
    return (
      <DashboardContainer>
        <Header>
          <Title>🌤️ Loading Weather Dashboard...</Title>
          <Subtitle>Gathering forecast data...</Subtitle>
        </Header>
      </DashboardContainer>
    )
  }

  return (
    <DashboardContainer>
      <Header>
        <Title>🌤️ Global Weather Dashboard</Title>
        <Subtitle>Explore climate conditions across 25 cities worldwide</Subtitle>
      </Header>

      <InsightSection>
        <InsightTitle>💡 Data Insights</InsightTitle>
        <InsightText>
          <strong>📊 What's interesting about this dataset?</strong> Our global weather data reveals fascinating climate patterns across continents. 
          The United States has the most diverse representation with cities ranging from tropical Miami to desert Phoenix, showcasing the country's varied climate zones.
        </InsightText>
        <InsightText>
          <strong>🌡️ Temperature Extremes:</strong> Novosibirsk shows the widest temperature range (0-75°F), while tropical cities like Bangkok and Yangon maintain consistently high temperatures year-round.
        </InsightText>
        <InsightText>
          <strong>💧 Rainfall Patterns:</strong> Yangon receives the most rainfall (106 inches/year) compared to Phoenix's desert climate with only 8 inches/year - that's over 13 times more precipitation!
        </InsightText>
        <InsightText>
          <strong>🔍 Try this:</strong> Filter by "United States" to compare different climate types within one country, or search for "Tropical Climate" to see cities with similar weather patterns.
        </InsightText>
      </InsightSection>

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

      <ChartsSection>
        <ChartControls>
          <ChartToggleButton 
            $active={showClimateChart}
            onClick={() => setShowClimateChart(!showClimateChart)}
          >
            {showClimateChart ? '👁️' : '👁️‍🗨️'} Climate Distribution
          </ChartToggleButton>
          <ChartToggleButton 
            $active={showCountryChart}
            onClick={() => setShowCountryChart(!showCountryChart)}
          >
            {showCountryChart ? '👁️' : '👁️‍🗨️'} Cities by Country
          </ChartToggleButton>
        </ChartControls>

        {showClimateChart && (
          <ChartContainer>
            <ChartTitle>🌤️ Temperature Distribution by Climate Type</ChartTitle>
            <ChartDescription>
              This chart shows the average minimum temperature and city count for each climate type. 
              Notice how Tropical and Desert climates have the warmest temperatures!
            </ChartDescription>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={climateData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.2)" />
                <XAxis dataKey="climate" stroke="#fff" angle={-15} textAnchor="end" height={100} />
                <YAxis stroke="#fff" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(102, 126, 234, 0.9)', 
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '10px',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Bar dataKey="count" fill="#667eea" name="Number of Cities" />
                <Bar dataKey="avgTemp" fill="#f093fb" name="Avg Min Temp (°F)" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        )}

        {showCountryChart && (
          <ChartContainer>
            <ChartTitle>🌍 Cities by Country (Top 8)</ChartTitle>
            <ChartDescription>
              The United States leads with the most cities in our dataset, followed by the United Kingdom and Myanmar. 
              This distribution helps us understand climate diversity across different nations.
            </ChartDescription>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={countryData}
                  dataKey="cities"
                  nameKey="country"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={(entry) => `${entry.country}: ${entry.cities}`}
                >
                  {countryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(102, 126, 234, 0.9)', 
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '10px',
                    color: '#fff'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        )}
      </ChartsSection>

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

      <DashboardGrid>
        {filteredCities.length > 0 ? (
          filteredCities.map(city => (
            <CityCard key={city.id} onClick={() => handleCityClick(city.id)}>
              <CityImage src={city.image} alt={city.name} />
              <CityInfo>
                <CityName>{city.name}</CityName>
                <CityDetails>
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
                </CityDetails>
              </CityInfo>
            </CityCard>
          ))
        ) : (
          <NoResults>
            ☁️ No cities found matching your criteria. Try adjusting your filters.
          </NoResults>
        )}
      </DashboardGrid>
    </DashboardContainer>
  )
}

export default Dashboard
