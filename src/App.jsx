import { useState, useEffect } from 'react'
import styled from '@emotion/styled'
import { getRandomCat } from './data/catsData'

const Container = styled.div`
  min-height: 100vh;
  background: #000;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
`

const Title = styled.h1`
  font-size: 4rem;
  margin-bottom: 1rem;
`

const Subtitle = styled.p`
  font-size: 1.5rem;
  margin-bottom: 2rem;
`

const CatEmojis = styled.div`
  font-size: 2rem;
  margin-bottom: 2rem;
`

const DiscoverButton = styled.button`
  background: #333;
  color: #fff;
  border: none;
  padding: 0.8rem 2rem;
  font-size: 1.2rem;
  border-radius: 5px;
  cursor: pointer;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #444;
  }
`

const CatCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 600px;
`

const CatName = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  font-weight: 400;
`

const AttributeList = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
`

const Attribute = styled.button`
  background: #8B7355;
  color: #fff;
  border: none;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
  font-weight: 400;

  &:hover {
    background-color: #9B8365;
  }
`

const CatImage = styled.img`
  width: 100%;
  max-width: 500px;
  height: 350px;
  object-fit: cover;
  border-radius: 5px;
`

const BanListContainer = styled.div`
  position: fixed;
  top: 2rem;
  right: 2rem;
  padding: 1.5rem;
  background: rgba(34, 34, 34, 0.95);
  border-radius: 10px;
  min-width: 250px;
  max-width: 350px;
`

const BanListTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
  text-align: center;
  font-weight: 400;
`

const BanListSubtitle = styled.p`
  font-size: 0.9rem;
  color: #aaa;
  text-align: center;
  margin-bottom: 1rem;
  line-height: 1.4;
`

const BanList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const BanItem = styled.span`
  background: #B85C5C;
  color: #fff;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.2s;

  &:hover {
    background: #C86C6C;
  }
`

function App() {
  const [cat, setCat] = useState(null)
  const [banList, setBanList] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch a random cat from local data
  const fetchCat = () => {
    setLoading(true)
    
    // Simulate API delay for better UX
    setTimeout(() => {
      const randomCat = getRandomCat(banList)
      
      if (randomCat) {
        setCat(randomCat)
      } else {
        console.warn('No cats available with current ban list')
        alert('No cats available! Too many attributes are banned. Try removing some from the ban list.')
      }
      
      setLoading(false)
    }, 300)
  }

  useEffect(() => {
    fetchCat()
  }, [])

  const handleAttributeClick = (type, value) => {
    const banItem = { type, value }
    const existingBanIndex = banList.findIndex(
      item => item.type === type && item.value === value
    )

    if (existingBanIndex >= 0) {
      setBanList(banList.filter((_, index) => index !== existingBanIndex))
    } else {
      setBanList([...banList, banItem])
    }
  }

  return (
    <Container>
      <Title>Veni Vici!</Title>
      <Subtitle>Discover cats from your wildest dreams!</Subtitle>
      <CatEmojis>
        😺😸😹😺😻😼🐱😺😸
      </CatEmojis>

      <DiscoverButton onClick={fetchCat} disabled={loading}>
        🐱 Discover!
      </DiscoverButton>

      {cat && (
        <CatCard>
          <CatName>{cat.name}</CatName>
          <AttributeList>
            <Attribute onClick={() => handleAttributeClick('breed', cat.breed)}>
              {cat.breed}
            </Attribute>
            <Attribute onClick={() => handleAttributeClick('weight', cat.weight)}>
              {cat.weight}
            </Attribute>
            <Attribute onClick={() => handleAttributeClick('origin', cat.origin)}>
              {cat.origin}
            </Attribute>
            <Attribute onClick={() => handleAttributeClick('lifeSpan', cat.lifeSpan)}>
              {cat.lifeSpan}
            </Attribute>
          </AttributeList>
          <CatImage src={cat.image} alt={cat.name} />
        </CatCard>
      )}

      <BanListContainer>
        <BanListTitle>Ban List</BanListTitle>
        <BanListSubtitle>Select an attribute in your listing to ban it</BanListSubtitle>
        <BanList>
          {banList.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#888', fontSize: '0.9rem' }}>
              No banned attributes yet
            </p>
          ) : (
            banList.map((ban, index) => (
              <BanItem 
                key={index}
                onClick={() => handleAttributeClick(ban.type, ban.value)}
              >
                {ban.value}
              </BanItem>
            ))
          )}
        </BanList>
      </BanListContainer>
    </Container>
  )

}

export default App
