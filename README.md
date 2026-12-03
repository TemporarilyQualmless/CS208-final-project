# CS208 Full Stack Final Project - Donut Shop Application

- Name: Josh Anderson
- GitHub: [https://github.com/TemporarilyQualmless/CS208-final-project]
- Term: Fall 2026

## Project Description

This is my final project which is a mock up website for Downtown Donuts. They requested
a functional website that has 4 pages including a landing page, menu, about section,
and comments page which has a functional comment sections where users are able to input 
their name along with a comment using a database to store the information. It was produced 
using Pug, Node.js, Express, MariaDB and CSS.

## Setup Instructions

This project was developed locally on MacOS and VS Code with Homebrew installed. 

## Clone Repository

```bash
git clone https://github.com/TemporarilyQualmless/CS208-final-project.git
cd CS208-final-project
```

### Install Node.js and the Database

If you do not have Node.js or MariaDB installed, please run:

```bash
brew install node
brew install mariadb
```

Then start the MariaDB server:

```bash
brew services start mariadb
```

## Create Database

Create database, comments table, and user:

```bash
mariadb < ./setup_scripts/create_comments_table.sql
```

The database settings are in bin/db.js

## Install Dependencies

```bash
npm install
```

## Run Web App

```bash
npm start
```

Finally, open [http://localhost:3000] in your browser

## Design Decisions

1. I chose to embed the pdf of the menu directly into the menu page, as it
seemed like a simple way to accomplish this requirement and proved to be functional.

2. I chose to follow the instructions of the color scheme closely to what was
asked in the brand guidelines, and did not veer from it with other colors, although tempted.

3. I decided to do the pagination feature instead of the load more button, as it made
for a shorter scroll and allowed to move back and forth between blocks of comments
easily.

4. Similar to the color scheme guidelines, I also made use of both logos provided, using
each on the appropriate background colors.

## Edge Cases

1. For inputs with whitespace only, I avoided submission of this type by trimming the
input, forcing whitespace-only comments to throw an error via length checks.

2. With inputs that are too long, I verified the length of name and comment
inputs and capped them at 30 and 400 characters respectively.

3. In the case of rapid double-clicking, when I tested this scenario, it resulted
in one comment being posted or the proper error being thrown, depending on input.

4. For the unreachable server/API, I created error messages for the database queries, although
for server issues, I did not implement this clean message to be thrown in that instance.

## Challenges & Learning

1. I have been having issues with codespaces running out nearly all semester, even when manually closing
active sessions. I knew for this project I would need to run it on a local server. So I was
forced to learn how to do this with custom SQL scripts as a work around the usage limits being so small.

2. One of my biggest challenges was trying to understand how to incorporate pagination. When I limited
the SQL query to 10 comments initially, it prevented me from accessing the older comments made. I had to figure
out how to get the total number of comments and use a page variable and OFFSET to display comments in groups of 10.
The nested database queries were harder to wrap my head around, although passing the results to Pug 
was not as bad. This task helped me better understand how JavaScript can interact with SQL.


## Citations
- CS208 zyBooks textbook 
- Provided full-stack starter code
- Google Fonts: https://fonts.google.com/
- ChatGPT: For syntax lookup, explanations not found in zyBooks, and certain troubleshooting
- MariaDB GRANT documentation:
  https://mariadb.com/docs/server/reference/sql-statements/account-management-sql-statements/grant

