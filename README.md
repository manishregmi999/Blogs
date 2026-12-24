# Blogs

A server-rendered blog application built with Node.js, Express, EJS, and MongoDB. Visitors can browse posts, read individual entries, create posts, and delete entries.

## Features

- Blog feed sorted by newest posts
- Individual post pages
- Form for creating posts with a title, summary, and body
- Post deletion
- About page and a custom 404 page

## Getting started

### Requirements

- Node.js and npm
- A MongoDB database

### Installation

1. Clone the repository.

   ```sh
   git clone https://github.com/manishregmi999/Blogs.git
   cd Blogs
   ```

2. Install dependencies.

   ```sh
   npm install
   ```

3. Configure the MongoDB connection string in `app.js` for your database.
4. Start the application.

   ```sh
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
app.js                   Express application and database connection
controller/              Blog request handlers
models/                  Mongoose schemas
routes/                  Blog routes
views/                   EJS pages and partials
public/                  Static stylesheets
package.json             Dependencies and start script
```

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Redirect to the blog feed |
| GET | `/blogs` | List posts |
| GET | `/blogs/create` | Show the creation form |
| POST | `/blogs` | Create a post |
| GET | `/blogs/:id` | View a post |
| DELETE | `/blogs/:id` | Delete a post |
| GET | `/about` | View the About page |
