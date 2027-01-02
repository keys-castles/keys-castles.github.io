import { Flex, Box, Card, Text, Avatar,  } from "@radix-ui/themes"

function AboutMe() {
    return (
        <Flex align="center" justify="center" style={{ minHeight: '100vh' }}>
            <Box maxWidth="1000px" maxHeight="1000px">
	          <Card>
	          	<Flex gap="5" align="center">
	          		<Box>
	          			<Text as="div" size="7" weight="bold">
	          				About Me
	          			</Text>
	          			<Text as="div" size="6" color="gray">
	          				I'm an undergraduate computer science and engineering student who likes building across the stack—especially where software runs into math, hardware, or messy real-world inputs.

                    Most recently, I've been building CADSYNTH, a React and FastAPI platform that turns 2D engineering blueprints into editable 3D files using OCR and sandboxed CadQuery execution. Outside of web systems and cloud infrastructure, I spend time on the occasional side project like multiplayer browser games.

                    I care less about sticking to one niche and more about understanding things from first principles and picking the right, most maintainable tool for the job.
	          			</Text>
	          		</Box>
                <Avatar
	          			size="9"
                  radius='full'
	          			src="assets/myself.jpg"
	          		/>
	          	</Flex>
	          </Card>
            </Box>
        </Flex>
    )
}

export default AboutMe