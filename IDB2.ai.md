# AI Report - Phase II

--- 

## Summary of AI Interactions:

### Tools Used:
- ChatGPT  
- Claude  

### Debugging help, Conceptual clarification, Code improvement, Alternative approaches, Other: 

**Kelly:**
- **Route Registration:** ChatGPT gave me the syntax to register the POST function as a route that responds to both GET and POST. This allowed the function to handle requests to `/sync` for both HTTP methods efficiently.  

- **Fixing “TypeError: dict can not be used as parameter”:** Inside the health services JSON, the `street_address` field contained a nested JSON string. When the code tried to save that directly to the database, it attempted to insert a Python dict into a column expecting a string. ChatGPT helped identify the issue and suggested changing the column type to JSON.  
```python
# Before
street_address: Mapped[str] = mapped_column(String(255))

# After
from sqlalchemy.dialects.mysql import JSON
street_address: Mapped[dict] = mapped_column(JSON)
```

- **Testing and CI Integration:** ChatGPT guided me through setting up Jest and Postman tests, and helped me run them successfully in the GitLab CI pipeline.

**Sakshi:**

**Data Scraping:** I used ChatGPT to help me understand how to scrape the data for pharmacies. Wenzhe and I used it to learn how to translate the .txt data file into a JSON format containing only the attributes we needed. It also helped us understand the outline of the routing file and how the GET calls were structured.

**Acceptance Tests and Selenium:** ChatGPT helped me understand how to write acceptance tests and set up Selenium. I learned that building a Docker container and running Selenium inside it prevented repeated dependency installations and fixed local setup issues.

**GitLab CI Integration:** When adding the frontend acceptance test job to .gitlab-ci.yml, I used ChatGPT to debug an issue caused by an outdated Docker image. ChatGPT suggested updating to the correct version, which fixed the integration.

```python
frontend-acceptance-tests:
  stage: test
  image: docker:25.0.3-cli
```

**Wenzhe:**

- **Backend Testing & CI Integration:** I used ChatGPT throughout development to support backend testing and continuous integration. It helped structure test cases with reusable code blocks, reducing repetition and improving readability.

- **Import Error Debugging:** ChatGPT helped me fix import errors by pointing out that I needed an __init__.py file in the tests directory so Python would treat it as a package.

- **Database Mocking and Test Isolation:** ChatGPT clarified how to use an SQLite in-memory database for tests instead of the production MySQL instance, which sped up the pipeline and made tests independent.

- **Mocking API Calls:** It introduced me to unittest.mock.patch to mock external API requests, which stabilized our test suite and prevented dependency on live endpoints.

- **GitLab CI Setup:** ChatGPT guided me on how to integrate backend tests into GitLab CI by creating a dedicated test stage that runs all unit tests before deployment.

**Wajeeh:**

- **Google Maps API:** I used Claude to understand how to make requests to the Google Maps API to render media on the React front pages.

- **Database Scripting & Refactoring:** I used ChatGPT to help build scripts that fill the database with closest IDs for testing purposes. It also helped me condense multiple “closest distance” functions into a single function to reduce redundancy.

- **Error Handling:** After completing my code, I asked ChatGPT to suggest error-checking statements, which helped me add more robust debugging logic.

- **Frontend Alignment & Pagination:** I used ChatGPT to verify alignment on the front pages and understand how to implement pagination using the React Bootstrap pagination component.

**Rohith:**

- **Backend deployment:** I used chatgpt and copilot for steps to deploy a backend from nothing using elastic beanstalk. Other than asking it for steps on how to set it up, it didn't help much with the cloud architecture, it was mostly used to check if i wasnt going crazy when I was checking if everything was set up correctly.

- **CI Setup for Auto Deployment:** Chatgpt help me with setting up the CI for auto deployment but it was mostly used for debugging why the CI runner could upload the app to the S3 bucket but couldnt deploy the new app version. It helped with finding the correct IAM policies needed to allow CI runner to do its job.

- **Database Debugging:** When we had bugs with the database and realized we changed the schema in the python app but not the database, I asked gpt to help with the commands needed to drop certain tables and alter table columns.

--- 

## Reflection on Use:

**What specific improvements to your code or understanding came from this AI interaction?**

- Fixed type and schema mismatches in database models.

- Improved testing workflow with Jest, Postman, and Selenium.

- Gained understanding of data scraping and route design.

- Enhanced test structure and efficiency with mocking and reusable code blocks.

- Improved UI alignment and pagination functionality.

**How did you decide what to keep or ignore from the AI’s suggestions?**

- We implemented suggestions that were verified through testing or documentation. We ignored vague or unnecessary steps and confirmed accuracy through debugging or trial runs. For ambiguous instructions, we compared AI output against real behavior or additional resources.

**Did the AI ever produce an incorrect or misleading suggestion? How did you detect that?**

- Some testing setup instructions were incomplete or outdated (e.g., older Docker image versions). These issues were detected when CI failed or dependencies were missing. Verification through logs, official documentation, or alternate sources confirmed the correct solutions.

---

## Evidence of Independent Work (Before-and-After Snippets)

**Fixing JSON Column Type:**
ChatGPT identified that inserting a Python dict into a string column was invalid and suggested using the MySQL JSON type instead.

Before:
```python
street_address: Mapped[str] = mapped_column(String(255))
```
After:
```python
from sqlalchemy.dialects.mysql import JSON
street_address: Mapped[dict] = mapped_column(JSON)
```

**CI Docker Image Update:**
ChatGPT helped update the outdated image in .gitlab-ci.yml, allowing the acceptance tests to run correctly.

Before:
```python
frontend-acceptance-tests:
  stage: test
  image: docker:19.03.12
```
After:
```python
frontend-acceptance-tests:
  stage: test
  image: docker:25.0.3-cli
```

---

## Integrity Statement

"We confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is our own work."

