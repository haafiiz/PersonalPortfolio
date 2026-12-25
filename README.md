
# Hafis Sabeer — Personal Portfolio

![Portfolio Preview](assets/og-image.png)

A responsive personal portfolio showcasing my professional experience, technical skills, projects, certifications, and continuous learning across IT infrastructure, networking, technical support, software quality engineering, and test automation.

Built as a lightweight static website using HTML, CSS, and JavaScript, without framework dependencies or a build process.

## Live Website

[Explore my portfolio](https://haafiiz.github.io/PersonalPortfolio/)

## About Me

I am a Computer Science and Engineering graduate with around two years of enterprise software quality engineering experience at Cognizant.

My professional experience includes application troubleshooting, functional testing, test automation, API validation, database testing, and CI/CD integration.

I am expanding my technical knowledge through independent learning and practical projects focused on IT infrastructure, networking, technical support, and system administration.

## Professional Focus Areas

- IT Infrastructure and Networking
- Technical Support and Troubleshooting
- Operating Systems and System Administration
- Software Quality Engineering
- Test Automation
- API and Database Testing
- Software Development and DevOps

## Portfolio Features

- Responsive layouts for desktop, tablet, and mobile devices
- Professional introduction and career overview
- Categorized technical skills
- Project showcase with development status
- Automation and quality engineering workflow
- Professional experience with measurable achievements
- Education and certification showcase
- GitHub profile and repository links
- Resume viewing and downloading
- Functional contact form with email delivery
- Career availability and relocation information
- Smooth scrolling and active navigation indicators
- Mobile-friendly navigation
- Custom SVG favicon
- SEO and social sharing metadata
- Custom Open Graph preview image

## Featured Projects

| Project | Category | Status |
| --- | --- | --- |
| QualityForge | Software Engineering & Test Automation | In Progress |
| Job Application Tracker | Software Development | Completed |
| Fuel at Doorstep | Web Development | Completed |
| Enterprise Network Simulation | Networking | Planned |
| Windows Server & Active Directory Lab | IT Infrastructure | Planned |
| IT Helpdesk & Troubleshooting Lab | Technical Support | Planned |

Planned projects represent future hands-on learning initiatives and are not presented as completed implementations.

## Technology Stack

| Category | Technology |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3 |
| Functionality | Vanilla JavaScript |
| Content Management | JavaScript Data Configuration |
| Contact Form | Formspree |
| Typography | Google Fonts |
| Graphics | SVG and PNG |
| Hosting | GitHub Pages |
| Version Control | Git and GitHub |

## Project Structure

```text
PersonalPortfolio/
├── assets/
│   ├── data.js
│   ├── script.js
│   ├── styles.css
│   ├── favicon.svg
│   ├── og-image.svg
│   └── og-image.png
├── resume/
│   └── Hafis_Sabeer_SDET.pdf
├── index.html
└── README.md
```

### File Responsibilities

| File | Purpose |
| --- | --- |
| `index.html` | Main page structure, sections, and metadata |
| `assets/data.js` | Portfolio content and configuration |
| `assets/script.js` | Dynamic rendering, navigation, and interactive functionality |
| `assets/styles.css` | Visual design, layouts, animations, and responsive styling |
| `assets/favicon.svg` | Custom browser tab icon |
| `assets/og-image.svg` | Editable social preview image source |
| `assets/og-image.png` | Social sharing preview image |
| `resume/` | Downloadable professional resume files |

## Running Locally

No package installation, framework, or build process is required.

### 1. Clone the repository

```bash
git clone https://github.com/haafiiz/PersonalPortfolio.git
```

### 2. Navigate to the project directory

```bash
cd PersonalPortfolio
```

### 3. Start a local development server

Using Python:

```bash
python3 -m http.server 8000
```

Open the following URL in your browser:

```text
http://localhost:8000
```

Alternatively, the website can be previewed using the Live Server extension in Visual Studio Code.

## Content Management

Most portfolio content is maintained in:

```text
assets/data.js
```

This separates portfolio content from presentation and functionality, making the website easier to maintain and extend.

The HTML, CSS, and JavaScript files can be updated independently when introducing new sections, layouts, or interactive features.

## Resume

The portfolio provides options to view and download my professional resume.

Resume files are maintained in the `resume/` directory.

Additional role-specific resumes may be introduced as my professional profile evolves.

## Contact Form

The contact form is integrated with Formspree to deliver visitor messages directly to my email inbox.

The implementation supports:

- Required field validation
- Email format validation
- Optional subject
- Asynchronous form submission
- Loading state
- Duplicate submission prevention while a request is pending
- Success and error feedback
- Network failure handling
- Form reset after successful submission

No private API credentials are stored in the frontend.

Anyone reusing this project should configure their own Formspree endpoint before deploying.

## SEO and Social Sharing

The website includes:

- Descriptive page title and metadata
- Canonical URL
- Open Graph metadata
- Twitter/X large image card metadata
- Custom favicon
- Social preview image with dimensions of 1200 × 630 pixels
- Alternative text for social preview images

The social preview image is maintained as an editable SVG and exported as PNG for broader platform compatibility.

## Deployment

The portfolio is hosted using GitHub Pages.

As a static website, it does not require a dedicated application server, database, or build pipeline.

The website can also be deployed to other static hosting platforms.

Custom domain support can be configured in the future.

## Future Improvements

- Complete IT infrastructure and networking lab projects
- Expand QualityForge with additional functionality and automation
- Publish detailed technical project case studies
- Introduce role-specific resumes
- Add technical articles and learning documentation
- Improve accessibility and performance
- Introduce automated portfolio regression tests
- Configure a custom domain

## Contact

**Hafis Sabeer**

IT & Technology Professional

- Email: [hafis.sabeer3@gmail.com](mailto:hafis.sabeer3@gmail.com)
- LinkedIn: [Hafis Sabeer](https://www.linkedin.com/in/hafis-sabeer/)
- GitHub: [@haafiiz](https://github.com/haafiiz)
- Portfolio: [Personal Portfolio](https://haafiiz.github.io/PersonalPortfolio/)

---

Designed, developed, and maintained by Hafis Sabeer.
