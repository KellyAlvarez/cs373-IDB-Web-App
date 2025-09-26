Canvas / Slack group number (be very sure about this)
    55085_04

Names of the team members
    Rohith Karthikeyan, Sakshi Patel, Wenzhe Zhou, Kelly Alvarez, Wajeeh Jafry



Name of the project (alphanumeric, no spaces, max 32 chars; this will also be your URL)
    MyHealthMatters

The proposed project:

    Community health navigator for low-income families - low-cost clinics, mental health services, etc

URLs of at least three data sources that you will programmatically scrape (at least one must be a RESTful API) (be very sure about this)
Data sources:
    https://data.austintexas.gov/Health-and-Community-Services/Austin-Public-Health-Locations/6v78-dj3u/about_data

    https://data.hrsa.gov/tools/web-services

    Google Maps Routes API: https://developers.google.com/maps/documentation/routes
    https://findtreatment.gov/

    https://data.cms.gov/api-docs

At least three models:
    clinics
    health services
    pharmacies


An estimate of the number of instances of each model
    clinics - 50
    health services - 30
    pharmacies - 30

Each model must have many attributes
    clinic 
    name - the name of the clinic
    hours open - hours of operation
    faculty - doctor name, owner, etc.
    location - address
    insurances accepted - names of insurances that are accepted
    appointments - upcoming appointments available
    distance from user (google maps) - 5 mile, 10 mile, 25 mile

    health services 
    service type - the type of service 
    eligiblity - age, gender,
    locations - where it is offerred
    cost - cost of each service type
    delivery mode (telehelp, mobile, inperson) - how the person can recieve it
    distance from user (google maps) - 5 mile, 10 mile, 25 mile

    pharmacies 
    name - the name of the pharmacy
    address - address location
    hours - hours of operation
    delivery available - telehelp, mobile, inperson
    insurance accepted - names of insurances that are accepted
    distance from user (google maps) - 5 mile, 10 mile, 25 mile

Describe five of those attributes for each model that will be on the cards and that you can filter or sort by


Instances of each model must connect to instances of at least two other models

    Clinics refer to Health Services and health services can also connect to clinics to see if that specific health service is offered there. 

    Health Services connect to pharmacies if prescriptions are necessary


    Clinincs connect to pharmacy if prescriptions are needed

    Pharmacies connect to clinics if they are a partner or prescriber



Instances of each model must be rich with different media (e.g., feeds, images, maps, text, videos, etc.) (be very sure about this)

Describe two types of media for each model

    Clinics: links to their location, pictures of the clinic, picture of faculty.

    Health services: videos of health services being done, show picture of clinic health service is offered at, text description of health service.

    Pharmacies: links to their location, pictures of the pharmacy.


Describe three questions that your site will answer
    1. Where can I find a cheap clinic near me that offers services I need?
    2. What are the nearby health services I am eligible for?
    3. Where is the nearest pharmacy that accepts my insurance?