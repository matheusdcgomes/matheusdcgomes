<a href="https://matheusdcgomes.github.io/"><img src="assets/banner.png" width="100%" alt="Matheus de Carlo Gomes, Java backend developer at GovPass, Curitiba, Brazil"></a>

<p align="center">
<a href="https://matheusdcgomes.github.io/"><img src="assets/buttons/portfolio.png" height="42" alt="See my portfolio"></a>
<a href="https://www.linkedin.com/in/matheusdcgomes/"><img src="assets/buttons/linkedin.png" height="42" alt="LinkedIn"></a>
<a href="https://matheusdcgomes.github.io/matheus-gomes-cv-en.pdf"><img src="assets/buttons/resume.png" height="42" alt="Resume (PDF)"></a>
<a href="mailto:matheus.carlo2015@gmail.com"><img src="assets/buttons/email.png" height="42" alt="Email"></a>
<a href="https://matheusdcgomes.github.io/pt/"><img src="assets/buttons/portugues.png" height="42" alt="Em português"></a>
</p>

I am **Matheus de Carlo Gomes**, a Junior Backend Developer working with **Java, Spring Boot and PostgreSQL**. I build and maintain a production system at GovPass, from the database and REST API to the web interface. In 1.5 years there I went from intern to full-time developer.

| At a glance | |
|---|---|
| **Current role** | Junior Software Developer at GovPass, since January 2026 |
| **Before that** | Software Developer Intern at GovPass, June to December 2025 |
| **Education** | Systems Analysis and Development, Universidade Tuiuti do Paraná, 2024 to 2026 |
| **Languages** | Portuguese (native), English (advanced) |

## What I do at GovPass

**Quotes.** Built the quoting module end to end: kanban board, price tables, PDF documents with a payment QR code and customer messages.

<details>
<summary>How I did it</summary>

- The board is in Vue 3 with drag and drop. The API loads one column at a time, with indexes made for that query.
- The price comes from the customer's contract. Without a contract, it uses the most specific price table.
- Scheduled jobs flag quotes with no answer after 3 and 7 days and pause them after 14.
- The list can be exported to Excel, and the PDFs can be downloaded together in a ZIP file.

`Java` `Spring Boot` `PostgreSQL` `Flyway` `Vue 3` `TypeScript` `JasperReports` `JUnit` `Mockito`

</details>

**Billing.** Fixed a billing error that caused a 10% revenue loss and changed the calculation to run in real time.

<details>
<summary>How I did it</summary>

- Each charge is recorded when the event happens, instead of being generated later.
- A PostgreSQL advisory lock per customer and month stops two requests from recording the same charge.
- I also built the dashboard that compares two periods.

`Java` `Spring Boot` `JDBC` `PostgreSQL` `Vue 3`

</details>

**Automation.** Built four Selenium automations that send requests and check their status on external web portals.

<details>
<summary>How I did it</summary>

- Each step of the portal is a class (Page Object), so a change on the site is fixed in one place.
- A nightly job closes the numbers of the day, and a dashboard shows output, queue time and failures.

`Java` `Selenium` `Spring Boot` `PostgreSQL` `Vue 3`

</details>

**Documents.** Built a PDF reader that extracts vehicle data, one file at a time or in batches, replacing manual typing.

<details>
<summary>How I did it</summary>

- PDFBox extracts the text, and regular expressions find the plate, year, city and weight.
- In a batch, the screen shows the result of each file.
- I also sign PDFs with a digital certificate, following the PAdES standard.

`Java` `PDFBox` `Regex` `Bouncy Castle` `Vue 3`

</details>

**Public API.** Extended the public REST API used by customers, documented with OpenAPI.

<details>
<summary>How I did it</summary>

- Added creation, search and editing of vehicles, license queries and control of the page size.

`Java` `Spring Boot` `OpenAPI`

</details>

**Access.** Added per-user permissions, per-customer features and Cloudflare Turnstile against bots.

<details>
<summary>How I did it</summary>

- An annotation says which permission or feature the endpoint needs, and Spring AOP checks it before the method runs.
- On the screen, a Vue component hides what the customer does not have.
- The change history shows who edited each field, with the old and the new value.

`Spring AOP` `Spring Security` `PostgreSQL` `Vue 3` `Cloudflare Turnstile`

</details>

**Platform.** Upgraded Spring Boot from 3.3 to 3.5 and moved the GitLab CI pipeline from Java 16 to 21.

<details>
<summary>How I did it</summary>

- Fixed what the new version broke and cleaned up the warnings it brought.

`Java 21` `Spring Boot` `Maven` `GitLab CI`

</details>

The company code is private, so this describes only my own work, in general terms.

## Skills and where I used them

| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | At work (GovPass) | Capstone (SafeRoute) |
|---|---|---|
| <img src="assets/stack/java.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Java** | Main language, every day: business rules, integrations, scheduled jobs and automations | The whole API, on Java 21 |
| <img src="assets/stack/spring.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Spring&nbsp;Boot** | REST services, scheduled jobs and the upgrade from 3.3 to 3.5 | Spring Boot 4, split into three Maven modules |
| <img src="assets/stack/openapi.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**REST&nbsp;APIs** | Endpoints for the web app and a public API for customers, with OpenAPI | API for the mobile app, with one place to handle errors |
| <img src="assets/stack/spring.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Spring&nbsp;Security** | Permissions per user and features per customer, checked with my own annotations (Spring AOP) | JWT login, BCrypt passwords and three access roles |
| <img src="assets/stack/postgresql.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**PostgreSQL** | Flyway migrations, indexes created without blocking the table and a lock against double charging | Five migrations, indexes and a unique constraint for the search grid |
| <img src="assets/stack/spring.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Spring&nbsp;Data&nbsp;JPA** | Repositories with custom queries, and plain JDBC where I needed the lock | Entities and repositories in their own module |
| <img src="assets/stack/pdf.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**PDF&nbsp;documents** | Reports with JasperReports, text reading with PDFBox and regex, digital signature with Bouncy Castle |  |
| <img src="assets/stack/junit.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**JUnit&nbsp;and&nbsp;Mockito** | Unit tests for quotes and pricing rules | Tests for sign-up, rescue teams, incidents, search grid and SOS time |
| <img src="assets/stack/selenium.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Selenium** | Four automations on external portals, organized with Page Objects |  |
| <img src="assets/stack/gitlab.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Git&nbsp;and&nbsp;GitLab&nbsp;CI** | Branches, merge requests and the pipeline that I moved to Java 21 | API and app in public repositories on GitHub |
| <img src="assets/stack/docker.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Docker** |  | API, PostgreSQL and demo data up with one command |
| <img src="assets/stack/aws.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**AWS&nbsp;EC2** |  | API deployed for the final presentation |
| <img src="assets/stack/vue.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Vue&nbsp;3** | In TypeScript: drag-and-drop kanban, forms, batch import and dashboards with charts |  |
| <img src="assets/stack/flutter.svg" width="30" align="absmiddle" alt="">&nbsp;&nbsp;**Flutter** |  | App with maps, GPS, three languages and a SQLite queue for when there is no signal |

## Project: SafeRoute

A mobile app and API that let hikers send an SOS without signal and help rescue teams split the search area. It was a team capstone project in 2026, and I wrote the code of the API and the app.

<p>
  <a href="https://matheusdcgomes.github.io/projects/saferoute/"><img src="assets/home.png" width="30%" alt="App home with a hike in progress and the SOS button"></a>
  <a href="https://matheusdcgomes.github.io/projects/saferoute/"><img src="assets/sos.png" width="30%" alt="SOS confirmation explaining that the alert is saved without internet"></a>
  <a href="https://matheusdcgomes.github.io/projects/saferoute/"><img src="assets/teams.png" width="30%" alt="Rescue team screen with the open incidents"></a>
</p>

- **The database prevents duplicate sectors.** A unique constraint on incident, row and column stops two teams from creating the same cell at the same moment. The rule holds even if two requests arrive together.
- **The SOS keeps its real time.** The API stores when the alert was triggered on the phone, not when it reached the server. For a rescue team, that difference changes where to look.
- **Access is checked in the service.** Services check ownership or role before returning someone's location. The API does not start without a JWT secret configured.

`Java 21` `Spring Boot 4` `PostgreSQL` `Docker` `AWS EC2` `Flutter` `SQLite`

**Code:** [Safe-Route-API](https://github.com/matheusdcgomes/Safe-Route-API) (Java, Spring Boot) and [Safe-Route-APP](https://github.com/matheusdcgomes/Safe-Route-APP) (Flutter). [More screens and details](https://matheusdcgomes.github.io/projects/saferoute/). The screens show test data.

## Contributions

<a href="https://matheusdcgomes.github.io/contributions/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/contributions-dark.svg">
    <img src="assets/contributions-light.svg" width="100%" alt="Contribution calendar for the last 18 months, combining GitHub and GitLab">
  </picture>
</a>

GitHub contributions plus commits from my two GitLab work accounts. Work repositories are private, so only daily counts are shown.
