import { useState } from 'react'
import { Theme, TabNav, Flex } from '@radix-ui/themes'
import { InstagramIcon, GithubIcon } from './components/Icons'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Theme appearance="dark" accentColor="orange" grayColor="gray" radius="none">

      <TabNav.Root>
        <Flex justify="between" align="center" width="100%">

          <Flex gap="1">
            <TabNav.Link>
            About
            </TabNav.Link>
            <TabNav.Link>
            Projects
            </TabNav.Link>
            <TabNav.Link>
            Contact
            </TabNav.Link>
          </Flex>

          <Flex gap="1">
            <TabNav.Link href='https://ig.me/m/keys.castles'>
              <InstagramIcon />
            </TabNav.Link>
            <TabNav.Link href='https://github.com/keys-castles'>
              <GithubIcon />
            </TabNav.Link>
          </Flex>
        
        </Flex>
      </TabNav.Root>
    
    </Theme>
    
  )
}

export default App

