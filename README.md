# Brenda’s Portfolio | HW6

Hi! This is the latest version of my portfolio. I used Eleventy to bring my pages together and make it easier to add new projects as I work on them.

[Take a look at my portfolio!](https://sparkly-custard-9529d1.netlify.app/)

## How to Build and Preview My Site

The build was checked from a fresh copy of the repo using Node.js `v24.24.0`. To try it yourself, open a terminal in the main project folder and run:

```sh
npm ci
npm run build
npm run preview
```

Then open http://localhost:8080/ in your browser. Eleventy puts the finished site in `_site/`, which is also the folder Netlify publishes.

## Rebuild Checks

- **shared navigation:** i put my navigation in `src/_includes/header.njk` so i only have to edit it in one place. to test it, change “Home” to “Home Page,” run `npm run build`, and check `/` and `/about.html` in the local preview. the label should change on both pages. you can see the shared navigation and footer on my deployed [home page](https://sparkly-custard-9529d1.netlify.app/) and [about page](https://sparkly-custard-9529d1.netlify.app/about.html).
- **adding a project:** i started with two projects, then added Thera Nova to `src/_data/projects.json`. after i rebuilt the site, it showed up in my [projects list](https://sparkly-custard-9529d1.netlify.app/projects/) and got its [own page](https://sparkly-custard-9529d1.netlify.app/projects/thera-nova/). all i had to do was add the new project to the JSON file.


## Portfolio Walkthrough

### 1. Who my portfolio is for

My portfolio is for people wanting to get to know me and see what I've done (a recruiter going through my projects). From the [home page](https://sparkly-custard-9529d1.netlify.app/) they can click on Technical Projects, go to the [Personal Portfolio Website](https://sparkly-custard-9529d1.netlify.app/projects/portfolio-website/) and then click Load Updates. I put the updates straight below the project description as I wanted them to see what the site was about first. If they wanted to know what I'd done then they could see the updates, click through to GitHub or tick the box to see up to 5 updates.

I keep my shared navigation and footer in src/\_includes/header.njk and src/\_includes/footer.njk. My homepage is in src/index.njk. When I build the site Eleventy uses src/\_data/projects.json in conjunction with src/projects.njk and src/project-detail.njk to generate the project list and each individual project page. The GitHub updates load into the browser when you click the button. project-updates.js deals with that request and saves the checkbox state to localStorage.

### 2. How i tested it

I tested the widget on my [live project page](https://sparkly-custard-9529d1.netlify.app/projects/portfolio-website/). Clicked 'Load updates' and saw 'Updates loaded!' and a commit that I could click. Switched DevTools to Offline and tried to refresh the updates. It said it couldn't load them and gave me a 'Try again' button. Went back online, clicked 'Try again' and the update appeared without having to reload the page at all.

In project-updates.js the loadUpdates() function checks response.ok and the catch block deals with the error message and retry button. I also turned off JS and could still see the project, go back to the list of projects and open the GitHub history. Those links are already in src/project-detail.njk.

### 3. Option B — Fetch and error handling

I discovered that fetch() can still return a response when GitHub returns a 404. That's why in loadUpdates() in project-updates.js I check response.ok. If it's false I throw an eror before attempting to read the JSON. The catch block then tells the user that the updates couldn't load and gives them a 'Try again' button. I've tested the retry by going offline and then back online again and can see the same error message and retry button.


### 4. Option A — What if GitHub is down a lot?

I'd keep the last set of updates that loaded successfully so that people can still see some of my work if GitHub goes down. In project-updates.js I'd save the updates and the time they were fetched to localStorage. If a request fails I'd show the saved updates with a message indicating when they were last fetched. I'd still have the Try Again button and the GitHub history link. If someone visits for the first time and there's nothing saved then they'd just see the error message.

The trade off is that the saved updates could be stale so I'd make the date very clear. I'd test it by loading the updates once, going offline and checking that the saved list and date are correct. Then I'd go back online and re-run the process to see that the date gets updated. I'd also test it in a fresh incognito window whilst offline to see what a first time visitor sees.