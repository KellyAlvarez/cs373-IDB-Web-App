# AI Report

## Summary of AI Interactions:

### Tools Used:
- ChatGPT

### Debugging help, Conceptual clarification, Code improvement, Alternative approaches, Other: 

**Rohith:**
- **Setting up AWS:**  I used ChatGPT to find the steps needed to deploy our website to AWS under our domain name. 
ChatGPT ended up giving me an ordered checklist of items to do in order to get the website up and running. 
Some steps were not very detailed so I either asked it to give me more fine grained instructions for that section or 
if GPT was hallucinating, I would look up a video for just that step. I also asked it for best practices to follow 
like not hardcoding access keys anywhere after making an IAM user (it told me to store as an ENV variable)

- **GitLab CI:** Asked ChatGPT to tell me how gitlab ci pipelines work and the general structure of a .gitlab-ci.yml file. 
Also helped me debug the deploy stage not working. Turns out I was using the wrong image. It also told me to do an 
invalidation on index.html so that changes to the website force the cached version of index.html to be invalid and makes 
cloudfront serve the files currently on S3.

**Sakshi:**
- **JSX, CSS:** I have very little experience in these two languages so I had to use AI in order to understand syntax and 
basic topics in the languages. I was able to learn components in react that can be reused in multiple different jsx files. 

- **About Me GitLab API:** I have never When I was trying to connect the issues and commit numbers with the About page, I 
ran into an issue where the commit and issue counts for some team members, like mine (Sakshi), weren’t showing up correctly 
because GitLab showed my contributions under two different accounts. At first I thought the problem was with how I was calling 
the API, but AI helped me realize the real issue was with matching the contributor names and emails. I learned that I needed to 
expand the alias list for each member to include all possible usernames and email variations they might use on GitLab.

**Wenzhe:**
- **Troubleshooting Blank Screens:** Troubleshooting blank screens: I used ChatGPT to debug why my model pages sometimes 
rendered as completely blank. Following the common causes provided, I checked for missing component exports and incorrect 
import paths, and located the issue.

- **Code Improvement:** When I’m designing the implementation, my initial thought is to build one grid for each model, but 
it makes my layouts too specific and has too many duplicated codes. I had an idea about reusing a ModelGrid component that 
can be used across all three models and asked ChatGPT to evaluate if it works. It helped me to improve the modularity of my 
code and also make it more readable in this way of implementation.

**Kelly:**
- **Postman Setup:** We used ChatGPT to understand how to properly install and configure Postman in order to design an API 
for our website. It provided instructions on downloading Postman and helped us navigate the platform. A better understanding 
of Postman came from this interaction with AI.

- **JSX & CSS Syntax:** Since these are new languages for me, I asked ChatGPT for clarifications on the correct syntax and 
style. This helped me learn how to use these languages better so I could use what I learned to work on the front end for our 
website and format my code more clearly.
- **Embedding Media:** I asked for instructions on how to source and import images into our project. I also asked how to embed 
a Google Maps component into the project so that it would display location information on the website. 

**Wajeeh:**
- **Homepage Design:** I used the AI tool on Figma to generate a design to start with. From there, I used some of their code to 
help create some components. I also needed ChatGPT’s help on how to convert the Tailwind CSS code to Bootstrap components. These 
conversions were mostly either buggy or ugly, so I had to go on my own using the rows and columns that bootstrap provides. When I 
was designing some of the rows and columns that were needed to create the hero page and the slideshow at the bottom of the homepage, 
I used ChatGPT to evaluate my code to make sure that I was doing everything correctly. 


- **Code Review:** Asked ChatGPT to review layout code for the homepage, including hero section and slideshow implementation. Received suggestions on improving layout with margins instead of flexbox.

---

## Reflection on Use:

### What specific improvements to your code or understanding came from this AI interaction?
- Deployment steps and CI/CD workflows were clarified.
- CSS/JSX layout understanding improved.
- Improving modular code design led to clearer and more readable code.
- Learned new tools like Postman and improved frontend media handling.
- Homepage design was improved by AI’s review and code suggestions.

### How did you decide what to keep or ignore from the AI’s suggestions?
- We accepted suggestions that improved clarity or fixed bugs but verified accuracy before using the suggestion.
- Some suggestions were rejected or modified due to layout issues or inaccuracy.
- We verified ChatGPT responses with videos, documentation, or trial and error when reponses were vague or incorrect.

### Did the AI ever produce an incorrect or misleading suggestion? How did you detect that?
- ChatGPT occasionally hallucinated steps (e.g. in AWS deployment) or gave incomplete guidance.
- Suggestions like how to convert the Tailwind CSS code to Bootstrap components were incorrect or not ideal. This was detected when 
the suggestions resulted in buggy or ugly code, so it was manual redesigned.
- Incorrect or misleadiing suggestions were detected through debugging, testing in browser, or consulting alternative sources like video tutorials.

---

## Evidence of Independent Work

### Before-and-After Snippets

**Rohith – GitLab CI Fix:**

ChatGPT helped debug the deploy stage not working. Turns out I was using the wrong image.
```yaml
# Before
image: alpine:3.20

# After
image: registry.gitlab.com/gitlab-org/cloud-deploy/aws-base:latest
```

**Wajeeh – Hero Section Layout Fix:**

ChatGPT suggested improving layout spacing using margin-left and margin-right to ensure full-width display. 
Previously, I was trying to rely on flexbox to center this component and make sure that it spanned from edge 
to edge. Then, AI suggested to me to just modify the margin-left and margin-right attributes. I learned that 
flexbox is better for positioning. 
```yaml
# Before
.hero-section { 
 display: flex; 
 flex-direction: column; 
 align-items: stretch;
 justify-content: center; 
}

# After
.hero-section {
  min-height: calc(100vh - 56px); /* full viewport minus navbar */
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center; /* vertical centering */
}

```

---

## Integrity Statement
"We confirm that the AI was used only as a helper (explainer, debugger, reviewer) and not as a code generator. All code submitted is our own work."
