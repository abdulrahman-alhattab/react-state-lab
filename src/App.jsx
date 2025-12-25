import { useState } from 'react'

function App() {
  const [money, setMoney] = useState(100)
  const [team, setTeam] = useState([])

  let member = []
  let zombieFighters = [
    {
      id: 1,
      name: 'Survivor',
      price: 12,
      strength: 6,
      agility: 4,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/0c2d6b.png'
    },
    {
      id: 2,
      name: 'Scavenger',
      price: 10,
      strength: 5,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/033a16.png'
    },
    {
      id: 3,
      name: 'Shadow',
      price: 18,
      strength: 7,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/262c36.png'
    },
    {
      id: 4,
      name: 'Tracker',
      price: 14,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/3c1e70.png'
    },
    {
      id: 5,
      name: 'Sharpshooter',
      price: 20,
      strength: 6,
      agility: 8,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/4b2900.png'
    },
    {
      id: 6,
      name: 'Medic',
      price: 15,
      strength: 5,
      agility: 7,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5a1e02.png'
    },
    {
      id: 7,
      name: 'Engineer',
      price: 16,
      strength: 6,
      agility: 5,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/5e103e.png'
    },
    {
      id: 8,
      name: 'Brawler',
      price: 11,
      strength: 8,
      agility: 3,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/67060c.png'
    },
    {
      id: 9,
      name: 'Infiltrator',
      price: 17,
      strength: 5,
      agility: 9,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/ac3220.png'
    },
    {
      id: 10,
      name: 'Leader',
      price: 22,
      strength: 7,
      agility: 6,
      img: 'https://pages.git.generalassemb.ly/modular-curriculum-all-courses/react-state-management-lab/assets/e41f26.png'
    }
  ]

  function handleRemoveFighter(zombieFighters) {
    if (team === 0) {
      return
    }
    setTeam(team - 1)
  }
  const [fighters, setFighters] = useState(zombieFighters)

  let totalStrength = 0

  team.forEach((member) => {
    totalStrength += member.strength
  })

  function handleAddFighter(zombieFighter) {
    setTeam([...team, zombieFighter])

    const filteredZombies = fighters.filter((oneZomb) => {
      return oneZomb.id !== zombieFighter.id
    })
if(money === 0 || money < 0){
  return
}
    setMoney(money - zombieFighter.price)


    setFighters(filteredZombies)
  }
  return (
    <>
      <h2>cash: {money}</h2>

      {fighters.map((oneFighter) => (
        <div>
          <img src={oneFighter.img} alt="" />
          <button
            onClick={() => {
              handleAddFighter(oneFighter)
            }}
          >
            add member{' '}
          </button>
          <button onClick={handleRemoveFighter}>Remove member</button>
          <h3>class: {oneFighter.name}</h3>
          <h3>price: {oneFighter.price}</h3>
          <h3>strength: {oneFighter.strength}</h3>
          <h3>agility: {oneFighter.agility}</h3>~
        </div>
      ))}
    </>
  )
}

export default App
