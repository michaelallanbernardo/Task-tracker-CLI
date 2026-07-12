#!/usr/bin/env node

// This script creates a simple CLI task tracker that stores data in a JSON file.
// It uses only built-in Node.js modules and is written in a beginner-friendly style.

const fs = require('fs');
const path = require('path');

// Path to the JSON file used for storing tasks.
const dataFilePath = path.join(__dirname, 'tasks.json');

// Helper function to read the tasks from the JSON file.
function readTasks() {
  try {
    const fileContent = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(fileContent);
  } catch (error) {
    // If the file does not exist yet, return an empty list.
    if (error.code === 'ENOENT') {
      return [];
    }

    // If the file contains invalid JSON, show a helpful message and exit.
    console.error('Could not read tasks file. Please check tasks.json.');
    process.exit(1);
  }
}

// Helper function to save the tasks array to the JSON file.
function writeTasks(tasks) {
  fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2));
}

// Helper function to create a new task object.
function createTask(description) {
  const now = new Date().toISOString();

  return {
    id: Date.now(),
    description,
    status: 'todo',
    createdAt: now,
    updatedAt: now,
  };
}

// Helper function to find a task by its id.
function findTask(tasks, id) {
  return tasks.find((task) => task.id === id);
}

// Helper function to update the timestamp on a task.
function touchTask(task) {
  task.updatedAt = new Date().toISOString();
}

// Helper function to print all tasks in a simple format.
function listTasks(tasks) {
  if (tasks.length === 0) {
    console.log('No tasks found.');
    return;
  }

  tasks.forEach((task) => {
    console.log(`[${task.id}] ${task.description} [${task.status}]`);
  });
}

// Main command handler that routes the input to the correct action.
function runCommand(args) {
  const [command, ...rest] = args;

  if (!command) {
    console.log('Usage: node task-tracker.js <command>');
    return;
  }

  const tasks = readTasks();

  switch (command) {
    case 'add': {
      // Add a new task using the description supplied by the user.
      const description = rest.join(' ').trim();

      if (!description) {
        console.log('Please provide a task description.');
        return;
      }

      const newTask = createTask(description);
      tasks.push(newTask);
      writeTasks(tasks);
      console.log(`Added task: ${newTask.description}`);
      break;
    }

    case 'list': {
      // Show every saved task.
      listTasks(tasks);
      break;
    }

    case 'update': {
      // Update an existing task description.
      const id = Number(rest[0]);
      const newDescription = rest.slice(1).join(' ').trim();

      if (!id || !newDescription) {
        console.log('Usage: node task-tracker.js update <id> "new description"');
        return;
      }

      const task = findTask(tasks, id);

      if (!task) {
        console.log(`Task with id ${id} was not found.`);
        return;
      }

      task.description = newDescription;
      touchTask(task);
      writeTasks(tasks);
      console.log(`Updated task ${id}`);
      break;
    }

    case 'delete': {
      // Remove a task from the list by id.
      const id = Number(rest[0]);

      if (!id) {
        console.log('Usage: node task-tracker.js delete <id>');
        return;
      }

      const taskIndex = tasks.findIndex((task) => task.id === id);

      if (taskIndex === -1) {
        console.log(`Task with id ${id} was not found.`);
        return;
      }

      tasks.splice(taskIndex, 1);
      writeTasks(tasks);
      console.log(`Deleted task ${id}`);
      break;
    }

    case 'mark-done': {
      // Mark a task as done.
      const id = Number(rest[0]);

      if (!id) {
        console.log('Usage: node task-tracker.js mark-done <id>');
        return;
      }

      const task = findTask(tasks, id);

      if (!task) {
        console.log(`Task with id ${id} was not found.`);
        return;
      }

      task.status = 'done';
      touchTask(task);
      writeTasks(tasks);
      console.log(`Marked task ${id} as done`);
      break;
    }

    case 'mark-in-progress': {
      // Mark a task as in progress.
      const id = Number(rest[0]);

      if (!id) {
        console.log('Usage: node task-tracker.js mark-in-progress <id>');
        return;
      }

      const task = findTask(tasks, id);

      if (!task) {
        console.log(`Task with id ${id} was not found.`);
        return;
      }

      task.status = 'in-progress';
      touchTask(task);
      writeTasks(tasks);
      console.log(`Marked task ${id} as in progress`);
      break;
    }

    default: {
      console.log('Unknown command. Available commands: add, list, update, delete, mark-done, mark-in-progress');
    }
  }
}

// Run the CLI with the provided command-line arguments.
runCommand(process.argv.slice(2));
