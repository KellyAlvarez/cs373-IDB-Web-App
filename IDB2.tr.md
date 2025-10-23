

# Technical Report - Phase II


---


## Purpose
The purpose of *My Health Matters* is to provide individuals from low-income communities with accessible tools to find affordable healthcare. Many people face barriers like different medication costs between pharmacies, or clinics that do not accept certain insurance providers. Our website bridges this gap by allowing users to compare healthcare providers, pharmacies, and services based on factors like price and insurance compatibility.


---


## User Stories

### We provided 5 user stories as customers for FitInNature (group 50585_05):

1. As a low income individual, I do not own a car. I would appreciate something like a Google map integration for each location to get the distance times via different modes of transportation e.g. walking, taking the bus, etcetera etcetera. This way, I can plan my arrival times for each event in advance. 

2. I cannot keep track of what events are going on. I may forget what events I might have signed up for, or which ones I was planning to go to. I would like to have some sort of profile creation system where my profile keeps track of which events I have signed up for. 

3. The social media profiles that a certain event has may be inaccessible for me. For example, they might have a Facebook page, but I don’t have a Facebook account, so I would rather not go through the hassle of having to make an account etc. I would like some sort of way to communicate with them through the app. It doesn’t necessarily have to be a direct messaging system, but perhaps a forum board or something like that for frequently asked questions. 

4. As an event host, I might want to be able to post the events that I have organized at a public space. Because of this, I want to be able to have a feature that allows me to create event instances and add things like photos and videos. I also want a way to see which users have signed up for my event.

5. I would like to be able to rate and review the places/events I go to so others in my community can gain valuable insights! Through this feature, I would be able to connect with others in my community and maybe find people to go to events and green spaces with. In addition, I would be able to plan ahead and know where I would like to go.

### We are also provided with 5 user stories from our customers:

1. As a user looking for health services, I would like for there to be a link to the websites of the health services so I can easily access them from your website.  
We provide a link on every service instance on the model page so that it can be accessed.


2. As a new user, I want to be able to understand if I meet the eligibility requirements for the health services on the website without having to search up the federal poverty line separately. This would make it a lot more convenient and easier to understand for users who don't already know what the FPL is.  
We added a calculator for people to see if they are on the Federal Poverty Line or not on the home page.
 
3. I would like to see a street view on Google Maps of the address of the location so I know what to look for when I visit it.
We added a map integration to each instance page.


4. As a returning user, I want to view dynamically updated health resource statistics on the About page, so I can understand how many clinics, services, and community programs are currently listed on the website.
We included this on our about page.


5. As a frequent user, I want to be able to dynamically load more results so that the initial page load will not take forever (delay from fetching 100s of data objects from the server), so I can see more results if requested (pagination).
We implemented pagination on each of our endpoints.


---


## API Documentation

- We designed a RESTful API using Postman to provide access to data from our website. Each model has endpoints to retrieve all instances as well as individual instances. For example, the Clinics model includes /clinics to fetch all clinics and /clinics/<id> to fetch a specific clinic. We did the same for Pharmacies and Services endpoints. We also documented endpoints that scrape/synchronize data from each API. For example, /api/clinics/sync scrapes data from the clinics API.


## Models:

- We designed three models for our project to connect low-income families to accessible healthcare: clinics, pharmacies, and health services.
Each model is able to be connected with other two models. For example, clinics can be linked to nearest pharmacies and health services.
Therefore, users can start from any model and seamlessly navigate to related ones.
- For implementation, to avoid repeating the same codes across different pages, we built a reusable React component called ModelGrid. It provides a grid layout where each instance of this model is displayed as a card. Pagination also allows the model pages to be divided into smaller pages which makes it easier to navigate.


## Instances:

The instance page design is consistent across all instance components ensuring a unified UI/UX and easy code maintenance. This modular structure allows for scalable, dynamic rendering of any resource type with minimal duplication of code.

### Each instance page renders the following:

- A navigation bar 
- Instance attributes (name, address, hours, phone, etc.)
- Google Maps and Street View embeds fetched via backend API calls
- Connected instances displayed in Bootstrap list groups, each with a “View” button that navigates to the corresponding instance page.
- Links to view all instances of that type (e.g., “View All Clinics” or “View All Pharmacies”)


### Functionality of an Instance Page:


- Each page uses useParams() from React Router to extract the instance ID from the route (e.g., /clinics/:id, /pharmacies/:id, or /services/:id).

- Upon loading, the component fetches data from the corresponding API endpoint (e.g., /api/clinics/:id, /api/pharmacies/:id, /api/services/:id). Additional requests retrieve connected instances (such as nearby clinics, pharmacies, or related services) using routes like /api/<model>/<id>/closest_<related_model>.

- Each instance will format fields such as address, website, and phone number. Addresses are parsed into human-readable form, and the formatted address is sent to external map and street view API endpoints to generate embedded location previews.

- Each instance page manages `loading`, `error`, and `data` states using React’s `useState` and `useEffect` hooks. While data is being fetched, a spinner is displayed. If an error occurs, an error message is rendered.


---


## Architecture Overview


- **Backend framework & libraries:** Flask, Waitress  
- **Database system & rationale:** MySQL, SQLAlchemy  
- **Hosting & deployment tools:** AWS RDS (database hosting), AWS Elastic Beanstalk (used to manage backend), AWS EC2 (compute for backend), AWS Cloudfront (handles HTTPS and routes `/api` to backend), AWS IAM (users, roles, and policies for GitLab CI runner), GitLab CI/CD (automatically builds and deploys website and backend to AWS)


---


## Frontend


**UI/UX considerations:**  
One of the biggest challenges that we ran into was having to find media for each of our instance pages. Each of the APIs gave highly specific data/addresses, and did not provide images or anything like that, so we could not depend on scraping in order to get these. Instead, we had to use an external geolocator API to find images of these addresses. First, we tried using Google Maps’ Places UI tool to find media for these addresses, but given their specificity, some of them did not have registered place ids in Google’s database. So, we decided to use Google’s map integration as well as their street view API to render these components. We migrated the actual API calls to conceal the API keys to the backend, and it would respond with an image returned by the API.


**Interactions with backend → calling backend endpoints with Axios:**  
The page components for clinics, pharmacies, and health services connect the frontend of the application to the backend APIs. Each component uses Axios to send requests to its respective backend endpoint (e.g., `/api/clinics`, `/api/pharmacies`, `/api/services`) whenever the page number changes. Each model’s attributes such as name, address, hours, website, and phone number are dynamically rendered through the `ModelGrid` component, which formats the data for display. The `PaginationComponent` adds the functionality to navigate between pages of results which updates the state and makes new API calls as necessary.


**Unit Tests + CI:**  
Unit testing was implemented on the frontend using Jest and React Testing Library to ensure that components function as expected. The tests covered components such as `PaginationComponent`, `ClinicsPage`, `PharmaciesPage`, and `ServicesPage`. These tests ensured that page headings rendered correctly, pagination buttons responded to user interaction, and components displayed loading or error messages when appropriate. Mocking with Jest simulates API responses via Axios which allows the tests to run without a live backend. Running these tests in the CI/CD pipeline helps ensure that updates to the frontend do not break existing features and that each user interface element works reliably across all pages.


**Acceptance Tests + CI:**  
Acceptance tests were implemented using Selenium to perform end-to-end testing of the frontend in a browser environment. This helped us verify that user flows work once the app is deployed. The tests check page navigation, rendering, and make sure that routes like Home, About, Clinics, and Services load correctly. We also went ahead and made sure headings and descriptions appear and pagination works. The tests run in GitLab CI through a `frontend-acceptance-tests` job that uses Docker within Docker to start containers, connect to Selenium, and execute tests using Pytest.


---


## Backend


The backend API is organized with 3 routing groups for Clinics, Health Services, and Pharmacies.


**Endpoint Summary Table**


| Endpoint | Method | Description |
|-----------|---------|-------------|
| `/api/clinics/` | GET | Returns paginated list of all clinics |
| `/api/clinics/<id>` | GET | Returns details of a specific clinic by ID |
| `/api/clinics/sync` | GET/POST | Synchronizes clinic data from Clinics API |
| `/api/services/` | GET | Returns paginated list of health services |
| `/api/services/<id>` | GET | Returns details of a specific service by ID |
| `/api/services/sync` | GET/POST | Synchronizes service data from Austin API |
| `/api/pharmacies/` | GET | Returns paginated list of pharmacies |
| `/api/pharmacies/<id>` | GET | Returns details of a specific pharmacy by ID |
| `/api/pharmacies/sync` | GET/POST | Import pharmacy data from local JSON |


Each endpoint returns structured JSON responses and includes error handling for missing data and issues.


**Backend Tests + CI:**  
Backend unit testing was implemented using Python’s built-in unittest framework, integrated with a lightweight, in-memory SQLite database to avoid reliance on external services. Instead of spinning up the production MySQL/Postgres instance, the test configuration points to sqlite+pysqlite:///:memory: so that schema creation, seeding, and queries can be executed quickly and in isolation. This approach ensures fast, repeatable tests and eliminates side effects between runs.
To simulate realistic conditions, we seeded the dummy SQLite database with representative data for pharmacies, health services, and clinics. This allowed us to verify pagination, field formatting, and error handling (such as 404s when a record is missing) without needing to load the entire production dataset.
For endpoints that depend on external APIs—such as those calling Google’s Distance Matrix API through the find_closest_entities helper—we applied patching and mocking. Using unittest.mock.patch, we replaced these distance-computing functions with deterministic dummy results, ensuring our tests remain stable and independent of live HTTP requests. This also let us validate the new “closest_*” endpoints (e.g., /clinics/<id>/closest_pharmacies) in a controlled environment.
In GitLab CI/CD pipeline, these backend tests run in a dedicated test stage before the build and deploy steps.


**Postman Tests + CI:**  
API testing was conducted using Postman collections and executed automatically in the GitLab CI/CD pipeline through Newman. The tests checked for correct response codes, data structures, and pagination fields to ensure backend endpoints for clinics, pharmacies, and health services functioned as expected. The GitLab pipeline uses Docker to start the backend and database containers, waits for the API to become healthy, and then runs the Newman tests against the live endpoints.


---


## Database


**Queries & stored procedures:**
 We used SQLAlchemy primarily as an ORM to execute queries against the database. This approach made it convenient to implement methods such as `get`, since SQLAlchemy returns objects that can be easily accessed and manipulated. It also simplified scripting for generating and testing dummy data, as object fields could be directly modified. Additionally, using SQLAlchemy provided built-in protection against SQL injection attacks, improving the security of our deployed application.


**Pagination strategies (backend):**  
To handle large datasets efficiently, we implemented backend pagination across the clinics, pharmacies, and health services endpoints. Each GET request accepts query parameters `page` and `page_size` (defaulting to 1 and 20), which are used to calculate SQLAlchemy queries with `offset` and `limit`. This design ensures that only a subset of rows is retrieved from the database at a time, rather than returning all records in a single response. This strategy provides scalability as the dataset grows – clinics, pharmacies, and health services can scale to thousands of records without overwhelming the server or slowing down the client experience.


**Pagination:**  
Pagination is used to manage large amounts of data in the database for clinics, pharmacies, and health services. Instead of loading all instances at once, the backend only returns 20 results for each page request. The frontend sends a request with a page number and the backend queries the database to return only the matching records. This keeps responses fast and reduces the load on both the server and browser. On the frontend, React keeps track of the current page using state variables and updates the display whenever users move to the next or previous page. Bootstrap pagination was used to design the navigation components. This setup allows users to explore database records efficiently while keeping the application responsive and scalable.


---


## Data Scraping


**Third-party APIs:** The project integrates third-party APIs to gather real-world data for clinics, pharmacies, and health services.


**Clinics:**  
The clinic's services data is collected from the City of Austin’s public health data API. The backend makes a GET request to  
`https://data.austintexas.gov/dataset/Austin-Travis-County-Vaccines-for-Children-Adult-S/kase-82fn`  
and simply loops through the dataset and adds every field that we needed from the JSON the GET endpoint provides to our database. This included name, zipcode, state, city, address, and license type. I originally created it as a script to be executed in the container, because it did not make sense to me to make an endpoint that can scrape data en masse. However, it proved to be difficult to execute commands in the container when we were deployed, so I just opted to create an endpoint like my team did and had the method take in a session db object.


**Services:**  
The health services data is collected from the City of Austin’s public health data API. The backend connects to the API endpoint  
`https://data.austintexas.gov/resource/6v78-dj3u.json`  
and retrieves structured JSON data containing information such as facility names, addresses, ZIP codes, hours, websites, and phone numbers. Each record from the API response is cleaned and validated before being stored in our database. The scraping script checks for existing records in the `HealthService` table to prevent duplicates. If a matching facility name already exists, the data can be updated, otherwise a new record is created. If a database error occurs, it rolls back any incomplete SQL transactions to prevent data corruption and returns a 500 error response with details about the issue.


**Pharmacies:**  
Since we discovered that pharmacy data did not have a direct public API endpoint available, we sourced a JSON dataset of pharmacy records from the Austin region, downloaded it, and placed it directly into our repository. The POST request `/api/pharmacies/sync` reads the JSON file, parses each record, and inserts or updates pharmacies in the database. The implementation checks for existing records by `pharmacy_name` to avoid duplicates: if a record already exists, its fields are updated; otherwise, a new `Pharmacy` object is created and added. The session is committed only after all records are processed, and in the event of a database error, the session is rolled back to maintain consistency.  
The main challenge was the absence of a stable third-party API for pharmacy data. Unlike the City of Austin’s health services API, pharmacy data could not be fetched dynamically. Our solution was to maintain a static JSON file within the repository to guarantee predictable data access. While this meant the data was not real-time, it allowed us to build and test all backend features reliably. Future iterations could replace the static file with a scraping script or API integration if such a service becomes available.


---


## Deployment & Hosting


**Cloud provider or server details:**
Using Elastic beanstalk to manage ec2 instance and internal networking between cloudfront, RDS and ec2. EC2 instance is running a t3.micro and t4g.micro.


**Environment variables & secrets:**
Environment variables used by the backend (like database username, password, host, db name, etc.) are stored in the environment properties section of Elastic Beanstalk configuration. Keys needed by GitLab CI are stored in the variables section of GitLab CI/CD.


**Domain & DNS setup**
Domain was obtained from namecheap. 2 dns records point to AWS Amazon certificate manager for the SSL certificate. Another 2 records point to the cloudfront distribution. 1 is for www.myhealthmatters.me and the other is for myhealthmatters.me


**CI/CD / Build Pipeline**
When commits are pushed to main, 4 tests (api, backend, front-end and frontend acceptance) run and any failure stops the pipeline. The next stage (build) builds the front end, zips the backend and stores them as artifacts. The deploy stage uses those artifacts along with AWS keys to a separate IAM user made just for the CI runner to deploy the files for the frontend to an S3 bucket and the zip with the backend files to the S3 bucket associated with the Elastic Beanstalk. It also tells Elastic Beanstalk to deploy the new app version it just put in S3. The app versions are tied to the pipeline number so it is easy to tell which pipeline runs and therefore what commit each app deployment/version is from. 




---


## Challenges and Solutions


**Pharmacy Scraping:**
A challenge I (sakshi) and Wenzhe faced during the pharmacy scraping was that there was no available JSON file/ API endpoint for us to scrape from, instead we had a txt file which we had to convert to JSON and also make sure that it only consisted of the attributes we wanted. This was a little complicated but we ended up figuring it out. Another issue was that the Pharmacy dataset was massive (4000+ entries), so we needed to trim it down. We initially tried to trim it down to the first 200 entries, but many of these entries were not in Austin. Because of this, we selected the entries that had the word Austin in their region column, and were naturally able to trim down the 4000 to 340 instances.


**Clinics Scraping:**
I originally created it as a script to be executed in the container, because it did not make sense to me to make an endpoint that can scrape data en masse. However, it proved to be difficult to execute commands in the container when we were deployed, so I just opted to create an endpoint like my team did and had the method take in a session db object.


**Related Instances:**
One of the biggest challenges that we faced was calculating the distances between instances. This is because we had to rely on an external API, like the Google Maps Distance Matrix API to compute the distance between two points. However, the main problem arose when we had to find a way to limit API requests. We had to stay under 10,000 requests, and every time we queried for the closest instances, we would have to make around ~500 at most. To circumvent this, we stored the distance results in a row in our models to act as a sort of cache to prevent repeated API calls. In addition to this, we wrote a script to fill these with dummy values for testing.


**AWS:**
We had (and are currently still having) a problem where the pharmacies page is able to talk to the backend and get info to fill out the page but the clinics and services page are not able to. We are still working out a solution to this but so far we have tried everything from messing with AWS settings that have to do with https vs http and trying to force https for api calls.


---


## Summary / Next Steps


In this phase, we established a stable foundation for both the frontend and backend. On the backend, we implemented unit tests with an in-memory SQLite database and mocking for external APIs, integrated them into GitLab CI/CD, and added pagination to all major endpoints. For data scraping, we incorporated external datasets to ensure that our database is seeded with real-world records. On the frontend, we connected pages to backend APIs with Axios, added pagination components, and validated behavior with Jest unit tests and Selenium acceptance tests in the CI pipeline.


Moving forward, we will focus on enhancing the usability of the application by adding filtering, searching, and sorting features to all model pages (clinics, pharmacies, and health services). Searching will be designed to feel “Google-like,” allowing users to enter multiple terms and receive relevant results even with flexible input. These features will build on the pagination system already in place, ensuring that users can navigate, filter, and locate healthcare providers efficiently as the dataset continues to grow.



