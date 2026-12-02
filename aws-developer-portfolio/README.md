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
