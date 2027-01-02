import React from "react";
import {
  Box,
  Button,
  Card,
  Flex,
  Grid,
  Heading,
  Text,
  TextArea,
  TextField,
} from "@radix-ui/themes";

export function ContactCard() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    // Handle submission (e.g., send to your API)
    console.log(Object.fromEntries(formData.entries()));
  };

  return (
    <Flex align="center" justify="center" style={{ minHeight: '100vh' }}>
    <Card
      size="4"
      style={{ maxWidth: 680, width: "100%", margin: "0 auto" }}
    >
      <form onSubmit={handleSubmit}>
        <Flex direction="column" gap="4">
          <Heading
            as="h2"
            size="8"
            align="center"
            weight="bold"
            style={{ letterSpacing: "0.04em", marginBottom: "0.5rem" }}
          >
            Reaching Out?
          </Heading>

          {/* First & Last Name */}
          <Grid columns={{ initial: "1", sm: "2" }} gap="4">
            <TextField.Root
              name="firstName"
              placeholder="First Name"
              size="3"
              variant="surface"
              required
            />
            <TextField.Root
              name="lastName"
              placeholder="Last Name"
              size="3"
              variant="surface"
              required
            />
          </Grid>

          {/* Email */}
          <TextField.Root
            name="email"
            type="email"
            placeholder="Email"
            size="3"
            variant="surface"
            required
          />

          {/* Message */}
          <TextArea
            name="message"
            placeholder="Enter message here..."
            size="3"
            variant="surface"
            rows={6}
            resize="vertical"
            required
          />

          {/* Bottom Row: Cloudflare Turnstile slot + Submit Button */}
          <Flex
            justify="between"
            align="center"
            wrap="wrap"
            gap="4"
            mt="2"
          >
            <Box
              width="300px"
              height="65px"
              style={{
                border: "1px solid var(--gray-7)",
                backgroundColor: "var(--gray-2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Mount your Cloudflare Turnstile widget here */}
              <Text size="2" color="gray">
                Turnstile Widget
              </Text>
            </Box>

            <Button
              type="submit"
              size="4"
              variant="surface"
              highContrast
              style={{ minWidth: 160, height: 65, cursor: "pointer" }}
            >
              SUBMIT
            </Button>
          </Flex>
        </Flex>
      </form>
    </Card>
    </Flex>
  );
}