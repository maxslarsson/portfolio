---
title: "Cornell Types"
seoTitle: "Cornell Types: iOS Myers-Briggs App"
summary: "An iOS app for Cornell students to find their Myers-Briggs type and talk about it, built for Cornell AppDev's Fall 2023 Hack Challenge."
intro: "My first iPhone app, built with five teammates for Cornell AppDev's Fall 2023 Hack Challenge. Cornell students take a short Myers-Briggs quiz, get a hand-drawn bear that matches their type, and post to a feed shared across campus."
order: 4
date: 2023-12-06
thumbnail: ../../assets/thumbnails/cornell-types.png
tags:
  - Swift
  - UIKit
  - iOS
repoUrl: https://github.com/maxslarsson/cornell-types-frontend
hero:
  type: video
  src: /videos/cornell-types.mp4
  poster: ../../assets/cornell-types-poster.jpg
  alt: "A screen recording of the Cornell Types iPhone app in the iOS Simulator: signing up, taking the personality quiz, getting a type, and browsing the stats and profile pages."
---

Six of us built it for Cornell AppDev's Fall 2023 Hack Challenge: three on the iOS app, two on the backend, and one designer. I worked on the iOS app with Alvaro Deras and David Lee.

![The welcome screen, a quiz question, and a quiz result of ESTJ with a blue bear](../../assets/cornell-types-quiz.png)

## What it does

You sign up with your Cornell email, verify it with a code, and pick your college. If you already know your type you can enter it. Otherwise the app walks you through a fifteen-question quiz and tells you what you are, with a short description and a bear to match. Every one of the sixteen types has its own bear, drawn by our designer, Shihan Gao.

Once you have a type you land on a shared feed, where posts are colored by the author's type, and you can write your own. A stats page shows how types break down across Cornell's colleges, and each user has a profile with their type and a bio.

![The post feed, the new post screen, and the stats page showing personality types by college](../../assets/cornell-types-feed.png)

## How it is built

The app is written in Swift with UIKit. It talks to the team's backend over a REST API using Alamofire, through a single networking layer that covers registration, email verification, the quiz, posts, and profiles. The [backend](https://github.com/tg329/cornell-types/tree/backend) was written by Hannah Zhou and Lakshmi Meghana Kesanapalli.

This was my first iOS app and my first time shipping something with a designer and a separate backend team, on a deadline. Most of what I learned was about agreeing on an API early and building screens against it before it existed.
