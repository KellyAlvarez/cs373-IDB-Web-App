
## Name of the project

## MyHealthMatters

## Canvas / Slack group number
- 55085_04

## Names of the team members, eid, gitlab id
- Rohith Karthikeyan, rk29267, rohith-k
- Sakshi Patel, sp55275, sakshibpatelUT
- Wenzhe Zhou, wz5369, WenzheZ 
- Kelly Alvarez, ka32898, kelly69141
- Wajeeh Jafry, waj495, wajeehjafry

## The proposed project:
- Community health navigator for low-income families to connect them with low-cost clinics, health services, and pharmacy information. Our platform will be able to help people find health services near them based on cost, location, eligibility, etc.

## URLs of at least three data sources that you will programmatically scrape:
- Austin Public Health Locations: https://data.austintexas.gov/Health-and-Community-Services/Austin-Public-Health-Locations/6v78-dj3u/about_data
- HRSA (Health Resources and Services Administration) Data API: https://data.hrsa.gov/tools/web-services
- Google Maps Routes API: https://developers.google.com/maps/documentation/routes
- FindTreatment (treatment options): https://findtreatment.gov/
- Centers for Medicare & Medicaid Services Data API: https://data.cms.gov/api-docs

## Three models:
- clinics
- health services
- pharmacies

## An estimate of the number of instances of each model:
- clinics - 50
- health services - 30
- pharmacies - 30

## Describe five of those attributes for each model that will be on the cards and that you can filter or sort by clinic:
**Clinics:**
- name - the name of the clinic
- hours open - hours of operation
- faculty - doctor name, owner, etc.
- location - address
- insurances accepted - names of insurances that are accepted
- appointments - upcoming appointments available
- distance from user (google maps) - 5 mile, 10 mile, 25 mile

**Health Services:**
- service type - the type of service 
- eligiblity - age, gender
- locations - where it is offerred
- cost - cost of each service type
- delivery mode (telehelp, mobile, inperson) - how the person can recieve it
- distance from user (google maps) - 5 mile, 10 mile, 25 mile

**Pharmacies:**
- name - the name of the pharmacy
- address - address location
- hours - hours of operation
- delivery available - telehelp, mobile, inperson
- insurance accepted - names of insurances that are accepted
- distance from user (google maps) - 5 mile, 10 mile, 25 mile

## Instances of each model must connect to instances of at least two other models:
- Clinics → connect to Health Services available at a given clinic and to Pharmacies if prescriptions are needed.
- Health Services → connect to Pharmacies if prescriptions are necessary and to Clinics to see if that specific health service is offered there. 
- Pharmacies → connect to Clinics if they are a partner or prescriber and to Health Services when medications are a recommended by the service.

## Describe two types of media for each model:
- Clinics: links to their location, pictures of the clinic, picture of faculty.
- Health services: videos of health services being done, show picture of clinic health service is offered at, text description of health service.
- Pharmacies: links to their location, pictures of the pharmacy.

## Describe three questions that your site will answer:
1. Where can I find a cheap clinic near me that offers services I need?
2. What are the nearby health services I am eligible for?
3. Where is the nearest pharmacy that accepts my insurance?

## Git SHA:
077f73a3536a9e0334acf2e41b025cf0a634d981

## Project Leader Phase 1:
- Sakshi Patel: 

**Project Leader Responsibilities:**
- Team Coordination: Scheduled meetings, delegated tasks, and ensured deadlines were met.  
- Progress Tracking: Monitored user story completion and feature implementation, ensuring that customer priorities were reflected in development.  

## Link to GitLab Pipelines
https://gitlab.com/sakshibpatelUT/cs373-fall-2025-55085_04/-/pipelines/2073229354

## Link to website 
https://www.myhealthmatters.me/

## Estimated Completion Time/ member
- Sakshi Patel - 8 hours
- Wajeeh Jafry - 4 hours
- Wenzhe Zhou - 6 hours
- Kelly Alvarez - 5 hours
- Rohith Karthikeyan - 6 hours

## Actual Completion Time/ member
- Sakshi Patel - 8 hours
- Wajeeh Jafry - 7 hours
- Wenzhe Zhou - 8 hours
- Kelly Alvarez - 7 hours
- Rohith Karthikeyan - 8 hours

## Estimated Customer Story Implementation Time:
- 1 hour

## Actual Customer Story Implementation Time:
- 3 hours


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