import React from 'react';
import styled from 'styled-components';
import Button from './components/Button';
import Card from './components/Card';
import Label from './components/Label';
import Text from './components/Text';
import HeroImage from './components/HeroImage';
import Img from './components/Img';

const Container = styled.div`
  font-family: Arial, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f5f5f5;
`;

const Section = styled.section`
  background-color: white;
  padding: 40px;
  border-radius: 10px;
  margin-bottom: 40px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const SectionTitle = styled.h2`
  font-size: 2rem;
  color: #282c34;
  border-bottom: 3px solid #61dafb;
  padding-bottom: 10px;
  margin-bottom: 30px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

const SkillBox = styled.div`
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #61dafb;
`;

const ResourceBox = styled.div`
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const SetupGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

const SetupCard = styled.div`
  background-color: #282c34;
  color: white;
  padding: 20px;
  border-radius: 8px;
`;

const SetupTitle = styled.h3`
  color: #61dafb;
  margin: 0 0 15px 0;
`;

const SetupList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SetupItem = styled.li`
  color: #ccc;
  padding: 5px 0;
  &:before {
    content: '$ ';
    color: #61dafb;
  }
`;

const LinkButton = styled.a`
  display: inline-block;
  margin-top: 10px;
  text-decoration: none;
`;

const Spacer = styled.div`
  margin: 10px 0;
`;

const Footer = styled.footer`
  text-align: center;
  padding: 20px;
  color: #666;
`;

function App() {
  return (
    <Container>
      {/* Work Section - Card component */}
      <Section>
        <SectionTitle>Work</SectionTitle>
        <Grid>
          <Card
            title="UI Component Library"
            body="A reusable React component library built with TypeScript and Styled Components. Includes 9 components with Storybook documentation and Jest tests."
            backgroundColor="#ffffff"
          />
          <Card
            title="UI Library with CI/CD"
            body="Extended the component library with Husky pre-commit hooks, ESLint, Prettier, and GitHub Actions for continuous integration."
            backgroundColor="#ffffff"
          />
          <Card
            title="Portfolio Website"
            body="A personal portfolio website built with React and TypeScript using the component library created in previous assignments."
            backgroundColor="#ffffff"
          />
        </Grid>
      </Section>

      {/* Skills Section - Label and Text components */}
      <Section>
        <SectionTitle>Skills</SectionTitle>
        <SkillsGrid>
          <SkillBox>
            <Label text="Languages & Frameworks" color="#282c34" />
            <Spacer />
            <Text
              content="React, TypeScript, JavaScript, HTML5, CSS3, Styled Components, Node.js"
              fontSize="0.95rem"
            />
          </SkillBox>
          <SkillBox>
            <Label text="Tools" color="#282c34" />
            <Spacer />
            <Text
              content="Git, GitHub, Docker, VS Code, Storybook, GitHub Actions, npm"
              fontSize="0.95rem"
            />
          </SkillBox>
          <SkillBox>
            <Label text="Practices" color="#282c34" />
            <Spacer />
            <Text
              content="CI/CD Pipelines, Unit Testing, Code Review, Agile Development, Component Driven Development"
              fontSize="0.95rem"
            />
          </SkillBox>
        </SkillsGrid>
      </Section>

      {/* Resources Section - Img, Label, Text and Button components */}
      <Section>
        <SectionTitle>Resources</SectionTitle>
        <Grid>
          <ResourceBox>
            <Img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
              alt="React"
              width="80px"
            />
            <Spacer />
            <Label text="React Documentation" color="#282c34" />
            <Spacer />
            <Text content="Official React docs for building user interfaces." />
            <LinkButton href="https://react.dev" target="_blank">
              <Button label="Visit React Docs" backgroundColor="#61dafb" />
            </LinkButton>
          </ResourceBox>

          <ResourceBox>
            <Img
              src="https://upload.wikimedia.org/wikipedia/commons/4/4c/Typescript_logo_2020.svg"
              alt="TypeScript"
              width="80px"
            />
            <Spacer />
            <Label text="TypeScript Documentation" color="#282c34" />
            <Spacer />
            <Text content="Official TypeScript docs for typed JavaScript." />
            <LinkButton
              href="https://www.typescriptlang.org/docs"
              target="_blank"
            >
              <Button label="Visit TypeScript Docs" backgroundColor="#3178c6" />
            </LinkButton>
          </ResourceBox>

          <ResourceBox>
            <Img
              src="https://raw.githubusercontent.com/storybookjs/brand/main/icon/icon-storybook-default.svg"
              alt="Storybook"
              width="80px"
            />
            <Spacer />
            <Label text="Storybook Documentation" color="#282c34" />
            <Spacer />
            <Text content="Build UI components in isolation with Storybook." />
            <LinkButton href="https://storybook.js.org" target="_blank">
              <Button label="Visit Storybook Docs" backgroundColor="#ff4785" />
            </LinkButton>
          </ResourceBox>

          <ResourceBox>
            <Img
              src="https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png"
              alt="Docker"
              width="80px"
            />
            <Spacer />
            <Label text="Docker Documentation" color="#282c34" />
            <Spacer />
            <Text content="Containerize applications with Docker." />
            <LinkButton href="https://docs.docker.com" target="_blank">
              <Button label="Visit Docker Docs" backgroundColor="#2496ed" />
            </LinkButton>
          </ResourceBox>
        </Grid>
      </Section>

      {/* Developer Setup Section */}
      <Section>
        <SectionTitle>Developer Setup</SectionTitle>
        <SetupGrid>
          <SetupCard>
            <SetupTitle>VS Code Setup</SetupTitle>
            <SetupList>
              <SetupItem>Prettier - Code formatter</SetupItem>
              <SetupItem>ESLint</SetupItem>
              <SetupItem>TypeScript Hero</SetupItem>
              <SetupItem>GitLens</SetupItem>
              <SetupItem>Docker Extension</SetupItem>
              <SetupItem>Auto Rename Tag</SetupItem>
            </SetupList>
          </SetupCard>

          <SetupCard>
            <SetupTitle>Terminal Setup</SetupTitle>
            <SetupList>
              <SetupItem>Windows Terminal</SetupItem>
              <SetupItem>PowerShell 7</SetupItem>
              <SetupItem>Git Bash</SetupItem>
              <SetupItem>Node.js v20</SetupItem>
              <SetupItem>npm v10</SetupItem>
            </SetupList>
          </SetupCard>

          <SetupCard>
            <SetupTitle>Preferred Editor Font</SetupTitle>
            <SetupList>
              <SetupItem>Fira Code</SetupItem>
              <SetupItem>Font Size: 14px</SetupItem>
              <SetupItem>Line Height: 1.5</SetupItem>
              <SetupItem>Font Ligatures: Enabled</SetupItem>
              <SetupItem>Tab Size: 2 spaces</SetupItem>
            </SetupList>
          </SetupCard>
        </SetupGrid>
      </Section>

      <Footer>
        <Text content="© 2026 Gurshan Sekhon — Built with React & TypeScript" />
      </Footer>
    </Container>
  );
}

export default App;
