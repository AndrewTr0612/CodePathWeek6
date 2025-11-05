import { useParams, useNavigate, Link } from 'react-router-dom'
import styled from '@emotion/styled'
import { weatherData } from '../data/weatherData'

const DetailContainer = styled.div`
  flex: 1;
`

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  color: #fff;
  text-decoration: none;
  margin-bottom: 2rem;
  transition: all 0.2s;
  width: fit-content;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateX(-5px);
  }
`

const HeroSection = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`

const HeroContent = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const HeroImage = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 15px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
`

const HeroInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`

const CityTitle = styled.h1`
  font-size: 3rem;
  color: #fff;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`

const CountryBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  color: #fff;
  font-size: 1.1rem;
  width: fit-content;
`

const Description = styled.p`
  color: rgba(255, 255, 255, 0.95);
  font-size: 1.1rem;
  line-height: 1.7;
  margin-top: 1rem;
`

const QuickStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
`

const QuickStat = styled.div`
  background: rgba(255, 255, 255, 0.15);
  padding: 1rem;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  text-align: center;
`

const QuickStatLabel = styled.div`
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

const QuickStatValue = styled.div`
  font-size: 1.3rem;
  font-weight: bold;
  color: #fff;
`

const DetailSection = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 15px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  color: #fff;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
`

const DetailCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`

const DetailCardTitle = styled.h3`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const DetailCardValue = styled.div`
  font-size: 1.5rem;
  color: #fff;
  font-weight: 600;
`

const HighlightBox = styled.div`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%);
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 15px;
  padding: 2rem;
  margin-bottom: 2rem;
  text-align: center;
`

const HighlightTitle = styled.h3`
  font-size: 1.3rem;
  color: #fff;
  margin-bottom: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`

const HighlightValue = styled.div`
  font-size: 2.5rem;
  color: #fff;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`

const NotFound = styled.div`
  text-align: center;
  padding: 4rem 2rem;
`

const NotFoundTitle = styled.h1`
  font-size: 3rem;
  color: #fff;
  margin-bottom: 1rem;
`

const NotFoundText = styled.p`
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 2rem;
`

function CityDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const city = weatherData.find(c => c.id === parseInt(id))

  if (!city) {
    return (
      <DetailContainer>
        <BackButton to="/">← Back to Dashboard</BackButton>
        <NotFound>
          <NotFoundTitle>🌍 City Not Found</NotFoundTitle>
          <NotFoundText>
            Sorry, we couldn't find information about this city.
          </NotFoundText>
        </NotFound>
      </DetailContainer>
    )
  }

  return (
    <DetailContainer>
      <BackButton to="/">← Back to Dashboard</BackButton>

      <HeroSection>
        <HeroContent>
          <HeroImage src={city.image} alt={city.name} />
          <HeroInfo>
            <CityTitle>{city.name}</CityTitle>
            <CountryBadge>
              📍 {city.origin}
            </CountryBadge>
            <Description>{city.description}</Description>
            <QuickStats>
              <QuickStat>
                <QuickStatLabel>Population</QuickStatLabel>
                <QuickStatValue>{city.population}</QuickStatValue>
              </QuickStat>
              <QuickStat>
                <QuickStatLabel>Elevation</QuickStatLabel>
                <QuickStatValue>{city.elevation}</QuickStatValue>
              </QuickStat>
            </QuickStats>
          </HeroInfo>
        </HeroContent>
      </HeroSection>

      <HighlightBox>
        <HighlightTitle>🌟 Best Time to Visit</HighlightTitle>
        <HighlightValue>{city.bestTimeToVisit}</HighlightValue>
      </HighlightBox>

      <DetailSection>
        <SectionTitle>🌡️ Climate Information</SectionTitle>
        <DetailGrid>
          <DetailCard>
            <DetailCardTitle>🌤️ Climate Type</DetailCardTitle>
            <DetailCardValue>{city.climate}</DetailCardValue>
          </DetailCard>
          <DetailCard>
            <DetailCardTitle>🌡️ Temperature Range</DetailCardTitle>
            <DetailCardValue>{city.temperature}</DetailCardValue>
          </DetailCard>
          <DetailCard>
            <DetailCardTitle>💧 Humidity</DetailCardTitle>
            <DetailCardValue>{city.humidity}</DetailCardValue>
          </DetailCard>
          <DetailCard>
            <DetailCardTitle>🌧️ Annual Rainfall</DetailCardTitle>
            <DetailCardValue>{city.rainfall}</DetailCardValue>
          </DetailCard>
        </DetailGrid>
      </DetailSection>

      <DetailSection>
        <SectionTitle>📊 Additional Details</SectionTitle>
        <DetailGrid>
          <DetailCard>
            <DetailCardTitle>🏙️ Population</DetailCardTitle>
            <DetailCardValue>{city.population}</DetailCardValue>
          </DetailCard>
          <DetailCard>
            <DetailCardTitle>⛰️ Elevation</DetailCardTitle>
            <DetailCardValue>{city.elevation}</DetailCardValue>
          </DetailCard>
          <DetailCard>
            <DetailCardTitle>🌍 Country</DetailCardTitle>
            <DetailCardValue>{city.origin}</DetailCardValue>
          </DetailCard>
          <DetailCard>
            <DetailCardTitle>📅 Best Visit Time</DetailCardTitle>
            <DetailCardValue style={{ fontSize: '1.1rem' }}>{city.bestTimeToVisit}</DetailCardValue>
          </DetailCard>
        </DetailGrid>
      </DetailSection>
    </DetailContainer>
  )
}

export default CityDetail
