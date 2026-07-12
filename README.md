# Task Tracker CLI

A simple beginner-friendly command-line task tracker built with Node.js.

## Features

- Add tasks
- List all tasks
- Update task descriptions
- Delete tasks
- Mark tasks as done
- Mark tasks as in progress
- Persist tasks in a JSON file

## Requirements

- Node.js installed on your machine

## Usage

Run the script with Node.js:

```bash
node task-tracker.js add "Buy milk"
node task-tracker.js list
node task-tracker.js update 1 "Buy bread"
node task-tracker.js delete 1
node task-tracker.js mark-done 1
node task-tracker.js mark-in-progress 1
```

## Project URL

Project repository: https://roadmap.sh/projects/task-tracker

## Storage

Tasks are stored in `tasks.json` in the project folder.

## Notes

This project uses only built-in Node.js modules and follows a simple, beginner-friendly structure.
