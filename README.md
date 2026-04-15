# Sekhon Gurshan Final Site - Portfolio Website

## Project Overview
A portfolio website built with React and TypeScript using the component
library created in Assignment 12. The site showcases completed work,
skills, resources, and developer setup. It includes ESLint, Prettier,
Husky pre-commit hooks, GitHub Actions CI/CD, and is containerized
using Docker running on localhost:5575.

---

## How I Created and Set Up the Project

### Step 1 - Created the project folder
mkdir sekhon_gurshan_coding_assignment14
cd sekhon_gurshan_coding_assignment14

### Step 2 - Created React app with TypeScript template
npx create-react-app sekhon_gurshan_final_site --template typescript
cd sekhon_gurshan_final_site

### Step 3 - Installed styled-components
npm install styled-components
npm install --save-dev @types/styled-components

### Step 4 - Copied component library from Assignment 12
Copied the entire src/components folder from sekhon_gurshan_coding_assignment12
into sekhon_gurshan_final_site/src/components
Copied .storybook folder from sekhon_gurshan_coding_assignment12
Components used in portfolio:
- HeroImage - Header banner section
- Card - Work/projects section
- Label - Skills section labels
- Text - Descriptions throughout
- Img - Resource icons
- Button - Visit links in resources

---

## Tooling Configuration

### Step 5 - Installed Prettier
npm install --save-dev prettier

Created .prettierrc file in project root:
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}

### Step 6 - Configured ESLint
ESLint comes pre-installed with Create React App.
Updated eslintConfig in package.json:
{
  "eslintConfig": {
    "extends": ["react-app", "react-app/jest"],
    "rules": {
      "import/no-anonymous-default-export": "off",
      "storybook/no-renderer-packages": "off",
      "@typescript-eslint/no-unused-vars": "off"
    }
  }
}

Created .env file with:
DISABLE_ESLINT_PLUGIN=true

### Step 7 - Installed and configured Husky
npm install --save-dev husky
npx husky init
Added "prepare": "husky" to scripts in package.json

Updated .husky/pre-commit file with the following checks:
- Prettier check - blocks commit if formatting is wrong
- ESLint check - blocks commit if code quality fails
- Jest tests - blocks commit if any test fails

### Step 8 - Configured GitHub Actions
Created .github/workflows/ci.yml
The workflow runs on every push and pull request to main/master
It runs the following checks automatically:
- Install dependencies
- Run Prettier check
- Run ESLint check
- Run all Jest tests
If any check fails GitHub notifies that the build failed

---

## Storybook Integration

### Step 9 - Copied Storybook config from Assignment 12
Copied .storybook folder into project root
Installed Storybook packages:
npm install --save-dev storybook @storybook/react @storybook/react-webpack5

### Step 10 - Ran Storybook to verify components
npm run storybook
Opens at http://localhost:6006
All 9 components visible with Default and Disabled stories

---

## Dockerization

### Step 11 - Created nginx.conf
Configured nginx to serve the app on port 5575

### Step 12 - Created Dockerfile
Two stage build:
Stage 1 - Node 20 Alpine builds the React app
Stage 2 - Nginx Alpine serves the production build on port 5575

### Step 13 - Pushed to GitHub
git init
git add .
git commit -m "Assignment 14 - Portfolio Website"
git remote add origin https://github.com/Gurshan0313/sekhon_gurshan_coding_assignment14.git
git push -u origin main

---

## How to Run on localhost:5575

### Step 1 - Clone the repository
git clone https://github.com/Gurshan0313/sekhon_gurshan_coding_assignment14.git
cd sekhon_gurshan_coding_assignment14

### Step 2 - Build the Docker image
docker build -t sekhon_gurshan_coding_assignment14 .

### Step 3 - Run the container
docker run --name sekhon_gurshan_coding_assignment14 -p 5575:5575 sekhon_gurshan_coding_assignment14

### Step 4 - Open browser at
http://localhost:5575
or
http://127.0.0.1:5575

---

## Stopping the Container
docker stop sekhon_gurshan_coding_assignment14

## Removing the Container
docker rm sekhon_gurshan_coding_assignment14

---

## Components Used from Assignment 12
- HeroImage - Full width header banner with title and subtitle
- Card - Project cards in work section
- Label - Section labels in skills and resources
- Text - Descriptions and content throughout
- Img - Resource icons in resources section
- Button - Visit links in resources section

## Built With
- React 19
- TypeScript
- Styled Components
- Storybook
- Husky
- Prettier
- ESLint
- GitHub Actions
- Docker + Nginxs