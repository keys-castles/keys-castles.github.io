import { useState, useEffect } from 'react'
import { Theme, TabNav, Flex, Box, Card, Avatar, Text } from '@radix-ui/themes'
import { InstagramIcon, GithubIcon } from './components/Icons'
import ThreeBackground from './pages/ThreeBackground'
import AboutMe from './pages/AboutMe'
import { ContactCard } from './pages/Contact'
import { ProjectsDossier } from './pages/Projects'

function App() {
  const [page, setPage] = useState('mountain')

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);


  function renderPage() {
    if (page === "about"){
      return <AboutMe />
    }
    else if (page === "projects") {
      return <ProjectsDossier />
    }
    else if (page === "contact") {
      return <ContactCard />
    }

    return null
  }

  return (

    <>
    <ThreeBackground />

    <main style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
      <Theme appearance="dark" accentColor="orange" grayColor="gray" radius="none" style={{ "--color-background": "transparent" }}>
    
        <TabNav.Root>
          <Flex justify="between" align="center" width="100%">
    
            <Flex gap="1">
              <TabNav.Link style={{pointerEvents: "auto"}} onClick={() => setPage("about")}>
              About
              </TabNav.Link>
              <TabNav.Link style={{pointerEvents: "auto"}} onClick={() => setPage("projects")}>
              Projects
              </TabNav.Link>
              <TabNav.Link style={{pointerEvents: "auto"}} onClick={() => setPage("contact")}>
              Contact
              </TabNav.Link>
            </Flex>
    
            <Flex gap="1">
              <TabNav.Link style={{pointerEvents: "auto"}} href='https://ig.me/m/keys.castles'>
                <InstagramIcon />
              </TabNav.Link>
              <TabNav.Link style={{pointerEvents: "auto"}} href='https://github.com/keys-castles'>
                <GithubIcon />
              </TabNav.Link>
            </Flex>
          
          </Flex>
        </TabNav.Root>

        {renderPage()}

      </Theme>
    </main>
    </>
  )
}

export default App

