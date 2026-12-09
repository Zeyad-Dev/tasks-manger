const { PRIORITIES } = require("../models/task.model");

// Every validator returns a list of readable messages. An empty list means the
// input is valid, and the controller turns the list into a 400 response.

function isFilledString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function has(body, key) {
  return Object.prototype.hasOwnProperty.call(body, key);
}

function validateTask(body, { partial = false } = {}) {
  const errors = [];

  if (!partial || has(body, "title")) {
    if (!isFilledString(body.title)) {
      errors.push("title is required and must be a non-empty string");
    } else if (body.title.trim().length > 200) {
      errors.push("title must be 200 characters or less");
    }
  }

  if (has(body, "category") && typeof body.category !== "string") {
    errors.push("category must be a string");
  }

  if (has(body, "priority") && !PRIORITIES.includes(body.priority)) {
    errors.push(`priority must be one of: ${PRIORITIES.join(", ")}`);
  }

  if (has(body, "completed") && typeof body.completed !== "boolean") {
    errors.push("completed must be true or false");
  }

  if (has(body, "dueDate") && body.dueDate !== null && Number.isNaN(Date.parse(body.dueDate))) {
    errors.push("dueDate must be a valid date or null");
  }

  return errors;
}

function validateNote(body, { partial = false } = {}) {
  const errors = [];

  if (!partial || has(body, "header")) {
    if (!isFilledString(body.header)) {
      errors.push("header is required and must be a non-empty string");
    } else if (body.header.trim().length > 200) {
      errors.push("header must be 200 characters or less");
    }
  }

  if (!partial || has(body, "description")) {
    if (!isFilledString(body.description)) {
      errors.push("description is required and must be a non-empty string");
    } else if (body.description.trim().length > 2000) {
      errors.push("description must be 2000 characters or less");
    }
  }

  if (has(body, "color") && !/^#?[0-9a-fA-F]{3,8}$/.test(String(body.color))) {
    errors.push("color must be a hex value like f44336");
  }

  return errors;
}

function validateList(body) {
  const errors = [];

  if (!isFilledString(body.name)) {
    errors.push("name is required and must be a non-empty string");
  } else if (body.name.trim().length > 60) {
    errors.push("name must be 60 characters or less");
  }

  return errors;
}

module.exports = { validateTask, validateNote, validateList };
