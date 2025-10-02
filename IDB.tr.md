# Technical Report

## Purpose
The purpose of **My Health Matters** is to provide individuals from low income communities with 
accessible tools to find affordable healthcare. Many people face barriers like different medication 
costs between pharmacies, or clinics that do not accept certain insurance providers. Our website 
bridges this gap by allowing users to compare healthcare providers, pharmacies, and services based on 
factors like price and insurance compatibility. 

---

## User Stories

### We provided 5 user stories as customers for FitInNature (group 50585_05):
1. As a low-income member in my community, I want to find parks in my city. I would like to find some 
information about the park. If possible, I also want to find out information about if they have a lake 
or not. I love to go fishing and finding an organization that fishes together at a certain lake or location 
would be incredible!
2. As a low income student, many organizations at my school cost money to join. Therefore, I need to find 
cost effective ways to socialize and meet new friends. Using FitInNature, I want to view upcoming events hosted 
by local organizations that are either free or cheap, so that I can join and build connections within my 
community. I want to be able to contact any admins for possible accommodations.
3. I am a parent looking for family-friendly spaces where my children can play. I want to check the eligibility 
and if there is a playground or not. I want to find a safe and interactive place for my kids.
4. As a new community member, I want to browse organizations in my neighborhood. I would also like to check if 
the organizations have open membership and contact information. I hope that I can easily join groups that fit 
my interests and start participating in local initiatives.
5. As a parent on a tight budget, I want to find family-friendly events happening in parks near me. I hope that 
I can plan fun, healthy outings for my children. I would like a platform that can help me find affordable resources 
and opportunities that are already available in my community and that are within my budget.

At first, some of the features we asked for are out of scope for Phase I (for example, filtering). After communicating 
with the developers, we modified the user stories and they successfully implemented the features we asked for.

### We are also provided with 5 user stories from our customers:
1. As a user, I want to be able to easily compare clinics to see attributes important to me. Attributes may include 
location/distance, hours, price range, and insurance accepted. This would allow me to make the best choice for my needs since 
important information is readily available.
2. As a user, I want to be able to see which pharmacies a clinic uses. This would allow me to determine whether my insurance is 
accepted if a prescription were to be ordered by the clinic. Being able to see the insurance accepted by the pharmacy and clinic 
simultaneously would prevent repeated page switching.
3. As a patient, I want to easily be able to compare the differences between health services. By having the ability to see side by 
side I can see the pros and cons of each option. This would allow me to determine which one would best fit my needs
4. As a user I want to be able to visually see where a clinic, pharmacy, or health service is located. By having a map service 
integration, I would be able to see where it is located and how I may get to the destination. This would allow me to make the most 
informed decision on where to go.
5. As a user, I want clinics, health services, and pharmacies to be connected. This would allow me to pick a clinic, see the services 
offered there, and the pharmacies they partner with. With the ability to see side-by-side comparison of the attributes between each 
connected instance (insurances shared, pricing, location), I can then see which collection aligns best with my needs.

Since our website is almost done when our customers created the user stories, we just checked if we have already implemented the features 
required by the customers. Most of the features required are implemented, except for: 1. User story #3: compare the difference between 
health services and 2. Maps for health services. We explained to our customers that for phase I, filtering is out of scope, so we agreed 
that listing the attributes side by side will work at this point. Also, we are not providing maps for health services because health services 
are provided at certain clinics or pharmacies, which we already implemented. User stories are important to us as developers because they help 
us understand the real needs and goals of our users, ensuring that all features we build stay focused on delivering value rather than just 
implementing technical requirements.

---

## API Documentation
- We designed a RESTful API using Postman to provide access to data from our website. The models all have endpoints to retrieve all instances 
as well as individual instances. For example, the Clinics model includes /clinics to fetch all clinics and /clinics/{id} to fetch a specific 
clinic. We did the same for Pharmacies and Services endpoints. Our documentation focuses on the design rather than the actual implementation 
and serves as a blueprint for the back end integration. 

## Models:
- We designed three models for our project to connect low-income families to accessible healthcare: clinics, pharmacies, and health services. 
Each model is able to be connected with other two models. For example, clinics can be linked to partner pharmacies and related health services. 
Therefore, users can start from any model and seamlessly navigate to related ones.
- For implementation, to avoid repeating the same codes across different pages, we build a reusable React component called ModelGrid. It provides 
a grid layout where each instance of this model is displayed as a card. This improves code modularity, ensures consistent styling, and is also 
easier to maintain.

## Instances:
Each model (clinics, services, pharmacies) has its own dedicated page with card layouts displaying attributes, media, and related instances. 

General layout of an instance page:
- useParams() extracts the instance id from the route (e.g. /clinics/:id).
- The id is used to index into the data set to fetch the matching instance attributes and create an instance object. These attributes are used when the page is rendered.
- The page displays the navigation bar, a carousel of images, instance name, and attributes such as name, location, hours, insurance accepted, appointments, etc.
- Connected instances are displayed in a list using clinic.connectedServices.map(...). Each connected instance has a View button that calls a routing function that redirects to the corresponding instance page. 
- The Learn More buttons also link to other model pages.
- Other cards include other links and images (e.g., a Google Maps embed for the clinic location and a photo of the facility).

## Toolchains:
Gitlab CI setup:
- Made .gitlab-ci.yml file
- Originally only had 2 stages with 1 job each to check if readme existed and build the artifacts
- Created new user in AWS IAM for the gitlab CI runner. Restricted access to only what it needed instead of just giving admin permissions.
- Added pipeline variables for AWS access key, secret access key, region, bucket name, cloudfront distribution ID. Used pipeline variables (key and secret key are set to masked and hidden) instead of hardcoding values since hardcoding them would make them visible in the .gitlab-ci.yml file which is really bad
- Updated .gitlab-ci.yml file to have a build stage and a deploy stage that used the values in the pipeline variables to push the newly built artifacts to S3 and deploy the website
- Added rules to make sure deployment only ran when changes were being made to main

Npm:
- Ran npm run build (calls some tools like vite)

Hosting:
- Acquire myhealthmatters.me domain from namecheap with student ($0) pricing
- Make AWS admin account
- Make an S3 bucket
- Acquire SSL certificate from Amazon Certificate Manager
    - This took some time because apparently when you put in the cname record names in the namecheap website for the ACM certificate, you have to do it without the period at the end or else the website settings menu will crash. It also took a while since the domain was new and it took ACM some time to verify it.
- Create a cloudfront distribution with the S3 bucket as its origin using OAC
- Upload artifacts from npm run build to S3 bucket and set default root object to Index.html
- Change area to US and Europe only
- Attach certificate from ACM
- Add Cname record on namecheap to point www.myhealthmatters.me to the cloudfront distribution

## Website Architecture:
- We chose React for our frontend because it is easy to use out of the box. Libraries like React Bootstrap provided predesigned components that helped us quickly create a clean, responsive UI. React’s component-based design lets us reuse code efficiently. For example, a single navigation bar or instance page could be reused across the site with different parameters. React also provides a way to do routing which is convenient and easy to read. Finally, React’s dynamic rendering allowed us to see updates instantly, which sped up experimentation within development.

---

## Challenges:

**Sakshi:**
- Designing About Page- I faced a few challenges while designing  the layout of the page, so I looked at other sites like the American Red Cross for ideas on how to organize sections like mission, team, and tools. Using their website for inspiration, I was able to consolidate all the requirements into different parts which gave it a clean look. I also wanted to make sure my design would be appropriate for the upcoming phases so making sure I could reuse it was also important. 
- GitLab API- The other main challenge was getting the GitLab API to work for fetching commits and issues. I had never called an API before so it was a completely new learning experience for me. At first, some data didn’t show up because I hadn’t included all of each team member’s aliases. Me and Rohith fixed this by adding all variations of names, usernames, and email addresses. Another issue was that GitLab only returns a limited number of results per request, so we had to set up pagination to get all the commits and issues. We started with working on getting the commits to show up first which was a very smart way to go about it because once we got that working it was easy to implement the commits in the same format.

**Wenzhe:**
- Building model pages and grid components –  A challenge was designing model pages that could display multiple attributes while remaining reusable. At first, I build one grid for each model, which makes my layouts too specific and has too many duplicated codes. I resolved this by building a ModelGrid component that accepts customized parameters and can be reused for all three models.
- Styling and alignment issue – When styling my cards, I struggled a little bit to align titles and attributes properly because CSS specificity caused conflicts with Bootstrap defaults. And I solved this using a custom CSS file (ModelPage.css).

**Kelly:**
- Building Instance Pages – Structuring the instance pages was a challenge initially since I wanted the design to be reusable for many instances. Changing the layout from hardcoded information to one that could use data from a JSON data set was an interesting design challenge. I solved this by pulling the data from an example JSON dataset using the useParams() hook. This allowed me to grab the correct id, look up the corresponding object in the JSON, and render that instance’s details to create its instance page. I also ran into issues implementing the image carousel. Every time the carousel changed to the next image, it would resize the margins and cause the layout to shift unexpectedly. I solved this by adjusting the carousel’s container styling so that it maintained a consistent size and prevented layout shifts between images. Debugging this taught me how sensitive styling can be to component behavior.
- Routing Across Instances - One of the challenges we faced was how to create navigation between related instances (e.g. from a clinic page to its linked pharmacy). At first we weren’t sure how to access and pass the correct IDs of related instances into the route. We solved this by building a modular routing structure in React, which allows dynamic URLs to fetch the appropriate instance data. As of now the pages have placeholder data, but the routing logic is in place to support real connections once the data from our sources is fully integrated.

**Rohith:**
- ACM SSL certificate – getting the SSL certificate happened to be a bit of a challenge with the cname’s and waiting for verification. In the Namecheap website when I was adding the name for a name record to point to ACM for DNS verification, the website would crash everytime i pasted in the value ACM gave me. After checking if it was because of the namecheap website having issues, I found out that it was because Namecheap auto inserts the period at the end of the name so all I had to do was remove the last period in the value that ACM gave me. 
- About page commit and issue metrics – We had some issues with getting the gitlab restful api to work. Sometimes it gave us values other than 0 but it was not the same as the values we found in gitlab or sometimes it would get the right amount of commits for 1 person but not the other. Turns out there were multiple issues. When debugging we found that gitlab was reporting that there were 2 different accounts under Sakshi’s name that had commits so we had to sum up the commits and issues for those 2 and display it under sakshi in the website. We don’t know what the other issue with the wrong numbers was but when we rewrote the code from scratch it went away so it must've been some typo or broken code somewhere.
- Gitlab CI – When initially building the CI pipeline, everything seemed to work but that happened to be because they were simple jobs. When I tried to make a deployment stage, the pipeline kept failing and I couldn't figure out why I kept getting the same error. I tried a new image from the gitlab register that was built specifically for aws cloud deployments and it worked

**Wajeeh**:
- Designing the home page - I had a lot of struggles designing the home page. The first struggle that I encountered was that the design that we would eventually go with would define the look and aesthetic of the entire website. Because of this, I was overwhelmed with how to design the look. I decided to look at Figma, and use their AI tools for design. I inputted what we needed to do and how we should do it. It gave us a nice starting point where we could use inspiration from. However, the code that it provided was mostly done in Tailwind CSS. Because of this, we had to rewrite the components to use React Bootstrap. When we were doing this, we had to make a lot of changes and experiment with the CSS page so that everything was laid out properly. Sometimes, components would stretch out, or not stretch out enough, so it took a lot of experimenting with different values in the CSS file, or trying some attributes while removing others. 
