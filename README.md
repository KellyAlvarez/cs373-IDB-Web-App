
# MyHealthMatters
MyHealthMatters is a full-stack web platform designed to help low-income families and underserved communities find affordable clinics, health services, and pharmacies based on location, cost, eligibility, and availability. The application aggregates and normalizes data from multiple public health and government sources to surface actionable, location-aware healthcare options.

## Demo Video
https://drive.google.com/file/d/1Zgcu_ksa2KuyrJJ47U_Su3mdEBALkHxm/view?usp=sharing 

## Names of the team members, eid, gitlab id
- Rohith Karthikeyan, rk29267, rohith-k
- Sakshi Patel, sp55275, sakshibpatelUT
- Wenzhe Zhou, wz5369, WenzheZ 
- Kelly Alvarez, ka32898, kelly69141
- Wajeeh Jafry, waj495, wajeehjafry

## Project proposal:
- Community health navigator for low-income families to connect them with low-cost clinics, health services, and pharmacy information. Our platform will be able to help people find health services near them based on cost, location, eligibility, etc.

## URLs of data sources scraped:
- Austin Public Health Locations: https://data.austintexas.gov/Health-and-Community-Services/Austin-Public-Health-Locations/6v78-dj3u/about_data
- HRSA (Health Resources and Services Administration) Data API: https://data.hrsa.gov/tools/web-services
- Google Maps Routes API: https://developers.google.com/maps/documentation/routes
- FindTreatment (treatment options): https://findtreatment.gov/
- Centers for Medicare & Medicaid Services Data API: https://data.cms.gov/api-docs

## Link to website:
https://www.myhealthmatters.me/

## Backend API link:
http://myhealthmatters-backend-env.eba-zhpn2rmu.us-east-1.elasticbeanstalk.com

## API docs link:
https://documenter.getpostman.com/view/37184496/2sB3QDvsw9

## Phase III
- Leader: Rohith Karthikeyan

**Project Leader Responsibilities:**
- Team Coordination: Scheduled meetings, delegated tasks, and ensured deadlines were met.  
- Progress Tracking: Monitored feature implementation, ensuring that customer priorities were reflected in development.

**Completion Time / member:**
- Sakshi Patel - estimated 4 hours, actual 2 hours
- Wajeeh Jafry - estimated 2 hours, actual 5 hours
- Wenzhe Zhou - estimated 4 hours, actual 3 hours
- Kelly Alvarez - estimated 2 hours, actual 3 hours
- Rohith Karthikeyan - estimated 3 hours, actual 3 hours

**Customer Story Implementation Time:**
- estimated 5 hours, actual 8 hours

**Link to GitLab Pipelines:**
https://gitlab.com/sakshibpatelUT/cs373-fall-2025-55085_04/-/pipelines

**GitSHA:**
6a49276e322d17338c625055f88a2029209cc187

## Phase II
- Leader: Wajeeh Jafry

**Project Leader Responsibilities:**
- Team Coordination: Scheduled meetings, delegated tasks, and ensured deadlines were met.  
- Progress Tracking: Monitored user story completion and feature implementation, ensuring that customer priorities were reflected in development.

**Completion Time / member:**
- Sakshi Patel - estimated 10 hours, actual 15 hours
- Wajeeh Jafry - estimated 15 hours, actual 22 hours
- Wenzhe Zhou - estimated 10 hours, actual 11 hours
- Kelly Alvarez - estimated 10 hours, actual 12 hours
- Rohith Karthikeyan - estimated 10 hours, actual 17 hours

**Customer Story Implementation Time:**
- estimated 10 hour, actual 13 hours

**Link to GitLab Pipelines:**
https://gitlab.com/sakshibpatelUT/cs373-fall-2025-55085_04/-/pipelines/2116453282

**GitSHA:**
f503c47bd78ba9ea22385e3ce97d718699a51d48

## Phase I
- Leader: Sakshi Patel

**Project Leader Responsibilities:**
- Team Coordination: Scheduled meetings, delegated tasks, and ensured deadlines were met.  
- Progress Tracking: Monitored user story completion and feature implementation, ensuring that customer priorities were reflected in development.

**Completion Time / member:**
- Sakshi Patel - estimated 8 hours, actual 8 hours
- Wajeeh Jafry - estimated 4 hours, actual 7 hours
- Wenzhe Zhou - estimated 6 hours, actual 8 hours
- Kelly Alvarez - estimated 5 hours, actual 7 hours
- Rohith Karthikeyan - estimated 6 hours, actual 8 hours

**Customer Story Implementation Time:**
- estimated 1 hour, actual 3 hours

**Link to GitLab Pipelines:**
https://gitlab.com/sakshibpatelUT/cs373-fall-2025-55085_04/-/pipelines/2073229354

**GitSHA:**
077f73a3536a9e0334acf2e41b025cf0a634d981

## Three models:
- clinics
- health services
- pharmacies

## An estimate of the number of instances of each model:
- clinics - 50 (Actual: 74)
- health services - 30 (Actual: 32)
- pharmacies - 30 (Actual: 340)

## Attributes for each model that will be on the cards and that you can filter or sort by:
**Clinics:**
- name - name of the clinic
- city - city of the clinic
- state - state of the clinic (TX)
- address - address of the clinic
- zip - zip code of the clinic
- license type - license type the clinic owned (Private, FQHC, HIV/STD, etc)
- closest pharmacies - 3 nearby pharmacies
- closest services - 3 nearby health services

**Health Services:**
- facility name - name of the facility of the health service
- street address - address of the services where it is offerred
- zip_code - zip code of the health service 
- phone_number - phone number that you can call to schedule the service
- website - website of the health service 
- hours - hours of the health service available
- closest pharmacies - 3 nearby pharmacies
- closest clinics - 3 nearby clinics

**Pharmacies:**
- name - name of the pharmacy
- address - address location of the pharmacy
- zip_code - zip code of the pharmacy
- phone_number - phone number of the pharmacy
- county - which county the pharamcy is located
- delivers - whether or not are delivers available
- medicaid - whether or not are medicaids available
- closest services - 3 nearby health services
- closest clinics - 3 nearby clinics

## Instances of each model must connect to instances of at least two other models:
- Clinics → connect to Health Services available near a given clinic and to nearby Pharmacies.
- Health Services → connect to Pharmacies nearby and to Clinics nearby. 
- Pharmacies → connect to Clinics nearby and to Health Services nearby.

## Types of media for each model:
- Clinics: location map and street view
- Health services: location map, street view, and links to the actual website (if applicable)
- Pharmacies: location map and street view

## Questions our site will answer:
1. Where can I find a cheap clinic near me that offers services I need?
2. What are the nearby health services I am eligible for?
3. Where is the nearest pharmacy that accepts my insurance?

## Comments


### Local development
```powershell
cd web
npm install
npm run dev
```
The dev server prints a local URL http://localhost:5173.
### Production build
```powershell
cd web
npm install
npm run build
```
The optimized bundle lands in `web/dist/` and is also preserved as a pipeline artifact.
