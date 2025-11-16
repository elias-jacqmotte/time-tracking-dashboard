# Frontend Mentor - Time tracking dashboard solution

This is a solution to the [Time tracking dashboard challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/time-tracking-dashboard-UIQ7167Jw). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Switch between viewing Daily, Weekly, and Monthly stats

I think this challenge (start to finish will take me 6 hours to make).

Day 1: Already spent 1.5 hours (General setup CSS, HTML + automatically generate 6 new divs for the cards.)
Day 2: Spent another 2.5 hours (Finishing up everything)

Total: 4 hours.

### Screenshot

#### Mobile layout
![Mobile design](./images/finished_product/mobile-layout.png)

#### Desktop layout
![Desktop design](./images/finished_product/desktop-layout.png)

#### Active state 
![Active state](./images/finished_product/active-state.png)

### Links

- Live Site URL: [Github pages](https://elias-jacqmotte.github.io/time-tracking-dashboard/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

In the first half of the development I had use a pseudo element to create the background of the cards. However when styling for larger screens I ran into the problem that it was not possible to have these tops aligned with the other element.  
Becuase of this, I have redone everything related to the cards, such that a card is actually a grid pattern which lays on top of each other.  
Using this method, the full container can be used to specify heights.


### Continued development

I was unable to create a highlight color on the image that has to be imported (three dots). Once I find this, I can change this!


## Author

- Frontend Mentor - [@elias-jacqmotte](https://www.frontendmentor.io/profile/elias-jacqmotte)
