# AWS Developer Portfolio

A responsive static developer portfolio built with HTML, CSS and vanilla JavaScript, designed for deployment with AWS Amplify Hosting.

## Features

- Responsive layout for desktop, tablet and mobile
- About, skills, projects, learning journey and contact sections
- Interactive browser-based terminal (`help`, `about`, `skills`, `projects`, `contact`, `clear`)
- Accessible navigation and reduced-motion support
- No backend, database, paid API, or build dependency

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- AWS Amplify Hosting
- GitHub continuous deployment

## Run locally

No package installation is required.

1. Download or clone this repository.
2. Open `index.html` in a browser.

For a local web server, you can use Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with AWS Amplify Hosting

1. Push this repository to GitHub on the `main` branch.
2. Open the AWS Amplify console.
3. Choose **New app** / **Host web app**, then select GitHub.
4. Authorize the Amplify GitHub App and select this repository and `main`.
5. Review the build settings. The included `amplify.yml` is for a static site with no build command.
6. Save and deploy.
7. Open the generated Amplify URL and test the site on desktop and mobile.

Every push to the connected branch can trigger a new deployment.

## Before publishing

- Replace `YOUR_EMAIL@example.com` in `index.html` with the email address you want public.
- Confirm the displayed education, skills and project descriptions.
- Add links to any certificates or AWS Builder Center profile you want to share.
- Do not describe a course-completion certificate as an AWS certification.
- Check that all public links work.

## Architecture

Visitor browser → AWS Amplify Hosting CDN → static HTML/CSS/JavaScript assets.

GitHub is the source repository. Amplify connects to the repository for deployment. The website does not require a database or runtime server.

## Cost and safety notes

This project is intentionally static and avoids optional paid resources. AWS Amplify pricing and Free Tier eligibility depend on the AWS account, plan, region and usage. Check the current pricing page and billing dashboard before deploying. Set a budget alert if available, monitor usage, and avoid adding paid resources such as a custom domain, WAF, backend APIs or server-side rendering unless separately approved.

## License

You may adapt this project for your personal portfolio. Review any third-party assets before adding them.
About

I'm Kanishka, a second-year B.Tech Information Technology student at J. J. College of Engineering and Technology, Tiruchirappalli. I'm interested in software development, cloud computing, AI and user-focused design. This portfolio is where I show what I've built and what I'm learning.

Features
Hero and About with an illustrated portrait, role tags and a "Current chapter" card
Toolkit grouped by area: languages, web, cloud and AI, databases and tools, design
Selected work with four project cards, each with its own illustration
Learning journey timeline, education and certification cards
Interactive terminal that answers commands such as help, about, skills, projects, certs, journey and contact
Floating tech background (Python, AWS, Flask, React.js and more) that respects reduced-motion settings
Contact panel with email, copy-to-clipboard, GitHub, LinkedIn and AWS Builder Center
Responsive layout for desktop, tablet and phone
Accessible by default: semantic landmarks, visible keyboard focus and prefers-reduced-motion support
Projects featured
Project	What it is	Tech
AgentX — Smart Action Guardian	AI action-safety prototype that classifies proposed actions into safety decisions. Simulation and evaluation only.	Python, Strands Agents, Amazon Bedrock
EduNexa — Learning Companion	AI learning assistant with explanations, quizzes, answer evaluation and local session history.	Python, Flask, Ollama, Strands Agents, Qwen 2.5
KaniMart — Multi-vendor Platform	Marketplace where sellers manage products and buyers browse, order and review.	C++, PostgreSQL
Smiggy — Surplus Food Delivery	App concept that connects restaurants with customers to reduce food waste.	React.js, Node.js
Tech stack
Markup and styling: HTML5, CSS3 (custom properties, grid, flexbox, backdrop-filter)
Behavior: vanilla JavaScript, no frameworks and no build step
Fonts: Inter, Space Grotesk, JetBrains Mono and Great Vibes through Google Fonts
Hosting: AWS Amplify
Project structure
.
├── index.html        # the whole site: markup, styles and scripts
├── docs/
│   └── screenshot.png
└── README.md
Run locally

No installation is needed.

bash
git clone https://github.com/Kani-max/<your-repo-name>.git
cd <your-repo-name>

# Option 1: open the file directly
open index.html          # macOS
start index.html         # Windows

# Option 2: serve it locally
python -m http.server 8000
# then visit http://localhost:8000
Deploy to AWS Amplify
Push this repository to GitHub.
Open the AWS Amplify console and choose Create new app, then GitHub.
Select the repository and the main branch.
Use the default build settings. The site is static, so no build command is required. If Amplify asks for a build spec, use:
yaml
version: 1
frontend:
  phases:
    build:
      commands:
        - echo "Static site, no build step"
  artifacts:
    baseDirectory: /
    files:
      - '**/*'
Save and deploy. Every push to main redeploys the site automatically.
Customize

Everything lives in index.html.

To change	Look for
Colors, fonts, spacing	the :root block at the top of the <style> tag
Project cards and illustrations	<section id="projects">
Skills	<section id="skills">
Repository links	the Explore repository links inside project cards
Terminal commands and answers	the COMMANDS object in the script at the bottom
Contact details	<section id="contact">
Floating background icons	the items array in the script

The portrait is embedded in index.html as a base64 image so the site works as a single file. To make editing easier, save the image as avatar.jpg next to index.html and set the <img class="avatar"> src to avatar.jpg.

Roadmap
[ ] Add repository links for KaniMart and Smiggy
[ ] Add live demos for AgentX and EduNexa
[ ] Add the AWS Builder Center project article
[ ] Connect a custom domain through Amplify
Contact
Email: rkanishka121@gmail.com
GitHub: github.com/Kani-max
LinkedIn: linkedin.com/in/kanishka-k-906055380
AWS Builder Center: @kani7772
License

© 2026 Kanishka K. All rights reserved.
