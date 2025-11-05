import styled from '@emotion/styled'
import { useLocation, Link } from 'react-router-dom'

const SidebarContainer = styled.aside`
  width: 280px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 2rem 1.5rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 2rem;
  height: fit-content;

  @media (max-width: 968px) {
    width: 100%;
    position: relative;
    top: 0;
    margin-bottom: 2rem;
  }
`

const SidebarTitle = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #fff;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`

const NavItem = styled.li`
  margin-bottom: 0.75rem;
`

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: all 0.2s;
  background: ${props => props.$active ? 'rgba(255, 255, 255, 0.2)' : 'transparent'};
  border: 1px solid ${props => props.$active ? 'rgba(255, 255, 255, 0.3)' : 'transparent'};

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.3);
    transform: translateX(5px);
  }
`

const IconWrapper = styled.span`
  font-size: 1.25rem;
`

const InfoSection = styled.div`
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
`

const InfoTitle = styled.h3`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
`

const InfoItem = styled.div`
  margin-bottom: 0.75rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  line-height: 1.5;
`

function Sidebar() {
  const location = useLocation()
  const isHomePage = location.pathname === '/'

  return (
    <SidebarContainer>
      <SidebarTitle>
        🌤️ Navigation
      </SidebarTitle>
      
      <NavList>
        <NavItem>
          <NavLink to="/" $active={isHomePage}>
            <IconWrapper>🏠</IconWrapper>
            <span>Dashboard</span>
          </NavLink>
        </NavItem>
      </NavList>

      <InfoSection>
        <InfoTitle>📊 About Dataset</InfoTitle>
        <InfoItem>
          <strong>25 Cities</strong> from around the world
        </InfoItem>
        <InfoItem>
          <strong>15 Countries</strong> represented
        </InfoItem>
        <InfoItem>
          <strong>8 Climate Types</strong> analyzed
        </InfoItem>
      </InfoSection>

      <InfoSection>
        <InfoTitle>💡 Quick Tips</InfoTitle>
        <InfoItem>
          Click on any city to view detailed information
        </InfoItem>
        <InfoItem>
          Use filters to find cities by country
        </InfoItem>
        <InfoItem>
          Toggle charts to compare different metrics
        </InfoItem>
      </InfoSection>

      <InfoSection>
        <InfoTitle>🎯 Insights</InfoTitle>
        <InfoItem>
          <strong>Tropical cities</strong> have the highest humidity levels
        </InfoItem>
        <InfoItem>
          <strong>Desert climates</strong> show extreme temperature ranges
        </InfoItem>
        <InfoItem>
          <strong>Oceanic cities</strong> have the most moderate weather
        </InfoItem>
      </InfoSection>
    </SidebarContainer>
  )
}

export default Sidebar
