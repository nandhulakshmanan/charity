import React from 'react'
import Homehero from './Homehero'
import Homeaboutpart from './Homeaboutpart'
import Homefeaturecausepart from './Homefeaturecausepart'
import Homewhatwedo from './Homewhatwedo'
import Homedonatepart from './Homedonatepart'
import Hometeampart from './Hometeampart'
import Hometest from './Hometest'

function Home() {
  return (
    <div>
      <Homehero/>
      <Homeaboutpart/>
      <Homefeaturecausepart/>
      <Homewhatwedo/>
      <Homedonatepart/>
      <Hometeampart/>
      <Hometest/>
    </div>
  )
}

export default Home