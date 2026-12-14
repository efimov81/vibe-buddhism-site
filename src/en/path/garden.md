---
layout: "layouts/journey-chapter.njk"
kind: "path"
id: "path-garden"
lang: "en"
slug: "garden"
title: "The Rock Garden"
summary: "At Fortan I moved from primarily server-side work to building interfaces with Angular."
company: "Fortan"
role: ""
technologies: ["Angular"]
focus: ["Frontend development", "Component architecture"]
experience: "Learned to define component boundaries around interface behavior."
image: "/assets/journey/garden.png"
alt: "A trail climbs through mountain mist to the summit"
epigraph: "The space between two stones belongs to the garden too."
relatedProjects: []
relatedArticles: []
seoTitle: "The Rock Garden — The Master's Path"
seoDescription: "At Fortan I moved from primarily server-side work to building interfaces with Angular."
draft: false
---

On the server I was used to thinking about the response a program would receive. An interface adds another question. What will a person see while waiting?

## Component boundaries

Consider a list with no rows. Is it still loading? Did the search find nothing? Did the request fail? All three can look like blank space. That helps the user very little.

Working with Angular, I learned to decide which component should distinguish those states and which could simply render rows. A seemingly visual boundary became an engineering decision.
