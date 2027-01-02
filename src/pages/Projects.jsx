import React, { useState, useEffect, useCallback } from "react";
import {
  Badge,
  Box,
  Button,
  Card,
  Flex,
  Grid,
  Heading,
  Link,
  Separator,
  Text,
} from "@radix-ui/themes";

const PROJECTS = [
  {
    id: "jacobs-ladder",
    title: "Jacobs Ladder",
    type: "Multiplayer PVP Platformer",
    year: "2026",
    role: "Full-Stack / Game Dev",
    summary:
      "Multiplayer PVP platformer with peer2peer synchronized player state, persistent player stats, and nice music.",
    highlight:
      "Built the real-time multiplayer networking layer using WebSocket signaling server and WebRTC data channels, as well as the custom backend for peer-discovery and authentication.",
    stack: ["React", "JavaScript", "Phaser", "PostgreSQL", "Flask/Python"],
    image: "assets/jacobsladder.png",
    liveUrl: "https://jacobsladder.vercel.app/",
    repoUrl: "https://github.com/MsalC1/Jacobs_Ladder",
    liveComponent: null,
  },
  {
    id: "boids",
    title: "Boids",
    type: "Flocking Simulation",
    year: "2025",
    role: "Solo Project",
    summary:
      "Browser-based simulation implementing Craig Reynolds' separation, alignment, and cohesion steering behaviors.",
    highlight:
      "Tuned spatial neighbor checks to keep frame times smooth as flock density scales up.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    image: "/assets/Boid.png",
    liveUrl: "https://example.com",
    repoUrl: null,
    liveComponent: null, 
  },
  {
    id: "cadsynth",
    title: "CADSYNTH",
    type: "2D-to-3D CAD Pipeline",
    year: "2026",
    role: "Full-Stack / Team Capstone Project",
    summary:
      "Internal web tool that generates accurate, editable 3D files from technical drawings and specification sheets.",
    highlight:
      "Sandboxed CadQuery execution behind FastAPI with OCR table extraction and automated CI testing.",
    stack: ["React", "FastAPI", "Python", "PostgreSQL"],
    image: "/images/cadsynth.png",
    liveUrl: null,
    repoUrl: null,
    liveComponent: null,
  },
];

export function ProjectsDossier({ projects = PROJECTS }) {
  const [index, setIndex] = useState(0);
  const [showLive, setShowLive] = useState(false);

  const total = projects.length;
  const project = projects[index];

  const handleNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
    setShowLive(false);
  }, [total]);

  const handlePrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
    setShowLive(false);
  }, [total]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev]);

  const formatNum = (n) => String(n).padStart(2, "0");
  const progressPct = ((index + 1) / total) * 100;

  return (
    <Flex align="center" justify="center" style={{ minHeight: '100vh' }}>
    <Box style={{ maxWidth: 1080, width: "100%", margin: "0 auto" }}>
      {/* Header Row */}
      <Flex justify="between" align="end" mb="4" wrap="wrap" gap="3">
        <Heading
          as="h2"
          size="8"
          weight="bold"
          style={{ letterSpacing: "0.04em" }}
        >
          Projects
        </Heading>

        <Flex align="center" gap="4">
          <Text
            size="2"
            color="gray"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {formatNum(index + 1)} / {formatNum(total)}
          </Text>

          <Flex gap="2">
            <Button
              variant="surface"
              size="2"
              onClick={handlePrev}
              style={{ cursor: "pointer", pointerEvents: "auto"}}
            >
              ← Prev
            </Button>
            <Button
              variant="surface"
              size="2"
              onClick={handleNext}
              style={{ cursor: "pointer", pointerEvents: "auto" }}
            >
              Next →
            </Button>
          </Flex>
        </Flex>
      </Flex>

      {/* Thin Progress Bar */}
      <Box
        mb="5"
        style={{
          width: "100%",
          height: 2,
          backgroundColor: "var(--gray-5)",
        }}
      >
        <Box
          style={{
            width: `${progressPct}%`,
            height: "100%",
            backgroundColor: "var(--gray-12)",
            transition: "width 200ms ease",
          }}
        />
      </Box>

      {/* Main Split-View Card */}
      <Card
        size="4"
        variant="surface"
        style={{
          border: "1px solid var(--gray-12)",
          backgroundColor: "var(--gray-1)",
        }}
      >
        <Grid columns={{ initial: "1", md: "5" }} gap="6" align="stretch">
          {/* Left: Visual / Interactive Frame (3 cols on md+) */}
          <Flex
            direction="column"
            gap="3"
            style={{ gridColumn: "span 3" }}
          >
            <Box
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 10",
                border: "1px solid var(--gray-8)",
                backgroundColor: "#000",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {showLive && project.liveComponent ? (
                project.liveComponent
              ) : (
                <img
                  src={project.image}
                  alt={project.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              )}
            </Box>

            {/* Optional Toggle if a live component is provided */}
            {project.liveComponent && (
              <Flex justify="between" align="center">
                <Text size="1" color="gray">
                  {showLive ? "Interactive preview active" : "Static preview"}
                </Text>
                <Button
                  size="1"
                  variant={showLive ? "solid" : "outline"}
                  highContrast
                  onClick={() => setShowLive((prev) => !prev)}
                  style={{ cursor: "pointer" }}
                >
                  {showLive ? "VIEW IMAGE" : "RUN LIVE DEMO"}
                </Button>
              </Flex>
            )}
          </Flex>

          {/* Right: Technical Spec Sheet (2 cols on md+) */}
          <Flex
            direction="column"
            justify="between"
            gap="4"
            style={{ gridColumn: "span 2" }}
          >
            <Flex direction="column" gap="4">
              {/* Title & Meta */}
              <Box>
                <Text size="1" color="gray" style={{ letterSpacing: "0.08em" }}>
                  FILE {formatNum(index + 1)} // {project.year}
                </Text>
                <Heading as="h3" size="6" mt="1">
                  {project.title}
                </Heading>
                <Text size="2" color="gray">
                  {project.type}
                </Text>
              </Box>

              <Separator size="4" />

              {/* Spec Rows */}
              <Flex direction="column" gap="2">
                <Flex justify="between" gap="3">
                  <Text size="1" color="gray">
                    ROLE
                  </Text>
                  <Text size="2" align="right">
                    {project.role}
                  </Text>
                </Flex>

                <Box mt="1">
                  <Text size="1" color="gray" as="div" mb="1">
                    OVERVIEW
                  </Text>
                  <Text size="2" style={{ lineHeight: 1.55 }}>
                    {project.summary}
                  </Text>
                </Box>

                <Box mt="1">
                  <Text size="1" color="gray" as="div" mb="1">
                    KEY HIGHLIGHT
                  </Text>
                  <Text size="2" style={{ lineHeight: 1.55 }}>
                    {project.highlight}
                  </Text>
                </Box>
              </Flex>

              {/* Tech Stack */}
              <Box>
                <Text size="1" color="gray" as="div" mb="2">
                  STACK
                </Text>
                <Flex gap="2" wrap="wrap">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      color="gray"
                      highContrast
                      size="2"
                    >
                      {tech}
                    </Badge>
                  ))}
                </Flex>
              </Box>
            </Flex>

            {/* Action Links */}
            <Flex gap="3" pt="2">
              {project.repoUrl && (
                <Button asChild variant="surface" size="2" style={{ flex: 1 }}>
                  <Link
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    underline="none"
                    style={{pointerEvents: "auto"}}
                  >
                    Source Code
                  </Link>
                </Button>
              )}
              {project.liveUrl && (
                <Button
                  asChild
                  variant="solid"
                  highContrast
                  size="2"
                  style={{ flex: 1 }}
                >
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    underline="none"
                    style={{pointerEvents: "auto"}}
                  >
                    Live Site
                  </Link>
                </Button>
              )}
            </Flex>
          </Flex>
        </Grid>
      </Card>

      {/* Bottom Quick-Jump Selector Strip */}
      <Flex gap="2" mt="4" wrap="wrap">
        {projects.map((p, i) => {
          const isActive = i === index;
          return (
            <Button
              key={p.id}
              variant={isActive ? "solid" : "outline"}
              highContrast
              size="2"
              onClick={() => {
                setIndex(i);
                setShowLive(false);
              }}
              style={{ cursor: "pointer", pointerEvents: "auto"}}
            >
              {formatNum(i + 1)} {p.title.toUpperCase()}
            </Button>
          );
        })}
      </Flex>
    </Box>
    </Flex>
  );
}