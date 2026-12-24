# Matheus de Carlo Gomes

**Junior Backend Developer | Java, Spring Boot, PostgreSQL**

I build and maintain a production system at GovPass, from the database and REST API to the web interface. In 1.5 years there I went from intern to full-time developer.

**[Portfolio](https://matheusgomeesdev.github.io/)** | **[Resume (PDF)](https://matheusgomeesdev.github.io/matheus-gomes-cv-en.pdf)** | **[LinkedIn](https://www.linkedin.com/in/matheusgomesdev/)** | **[Email](mailto:matheus.carlo2015@gmail.com)** | **[Em português](https://matheusgomeesdev.github.io/pt/)**

| At a glance | |
|---|---|
| Current role | Junior Software Developer at GovPass, since January 2026 |
| Before that | Software Developer Intern at GovPass, June to December 2025 |
| Education | Systems Analysis and Development, Universidade Tuiuti do Paraná, 2024 to 2026 |
| Languages | Portuguese (native), English (advanced) |
| Location | Curitiba, Brazil (UTC-3) |

## What I have delivered at work

- **Billing:** fixed an error that caused a 10% revenue loss and changed the calculation to run in real time.
- **Quotes:** built a module with a kanban board, PDF documents and customer messages.
- **Automation:** automated requests and status checks on external web portals with Selenium.
- **Documents:** built a PDF reader that extracts vehicle data and replaced manual typing.
- **Public API:** added endpoints used by customers, documented with OpenAPI.
- **Platform:** upgraded Spring Boot and moved the GitLab CI pipeline to Java 21.

## Skills and where I used them

| Skill | At work (GovPass) | Capstone (SafeRoute) |
|---|---|---|
| **Java** | Main language, every day | Whole API, on Java 21 |
| **Spring Boot** | Features, upgrades and scheduled jobs | Spring Boot 4 in three Maven modules |
| **REST APIs** | Public API used by customers, with OpenAPI | API that serves the mobile app |
| **PostgreSQL, Spring Data JPA** | Schema changes, queries and indexes | Schema, constraints and indexes |
| **Spring Security** | Permissions per user and features per customer | JWT, BCrypt and three access roles |
| **JUnit, Mockito** | Tests for business rules | Tests for services and access rules |
| **Selenium, JasperReports** | Portal automation and customer documents | |
| **Docker, AWS EC2** | | API and database deployed with Docker Compose |
| **Vue 3, TypeScript** | Screens, forms, kanban and dashboards | |
| **Flutter** | | App with maps, GPS and offline queue |

## Featured project: SafeRoute

A mobile app and API that let hikers send an SOS without signal and help rescue teams split the search area. Team capstone project in 2026. I wrote the code of the API and the app.

<p>
  <a href="https://matheusgomeesdev.github.io/projects/saferoute/"><img src="assets/home.png" width="200" alt="App home with a hike in progress and the SOS button"></a>
  <a href="https://matheusgomeesdev.github.io/projects/saferoute/"><img src="assets/sos.png" width="200" alt="SOS confirmation explaining that the alert is saved without internet"></a>
  <a href="https://matheusgomeesdev.github.io/projects/saferoute/"><img src="assets/rescue-grid.png" width="200" alt="Map with the search grid around the SOS position"></a>
</p>

- **Works offline:** the phone stores the SOS and GPS points and sends them when the connection returns, keeping the time the alert was triggered.
- **No duplicate search:** a database constraint stops two teams from creating the same 100 m × 100 m cell.
- **Stack:** Java 21, Spring Boot 4, PostgreSQL, Docker, AWS EC2, Flutter, SQLite.

**Source code:** [Safe-Route-API](https://github.com/MatheusGomeesDev/Safe-Route-API) (Java, Spring Boot) and [Safe-Route-APP](https://github.com/MatheusGomeesDev/Safe-Route-APP) (Flutter).

[Read the technical decisions](https://matheusgomeesdev.github.io/projects/saferoute/). Map data © OpenStreetMap contributors; the people shown are fictional.

## Contributions

<a href="https://matheusgomeesdev.github.io/contributions/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/contributions-dark.svg">
    <img src="assets/contributions-light.svg" width="100%" alt="Contribution calendar for the last 18 months, combining GitHub and GitLab">
  </picture>
</a>

GitHub contributions plus commits from my two GitLab work accounts. Work repositories are private, so only daily counts are shown.
