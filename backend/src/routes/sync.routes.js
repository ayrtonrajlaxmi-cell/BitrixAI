const express = require("express");

const router = express.Router();

const syncDeals = require("../services/dealsSync.service");
const syncLeads = require("../services/leadsSync.service");
const syncContacts = require("../services/contactsSync.service");
const syncUsers = require("../services/usersSync.service");
const syncTasks = require("../services/tasksSync.service");

router.get("/sync/leads", async (req, res) => {

  await syncLeads();

  res.json({
    success: true,
    message: "Leads synced successfully"
  });

});

router.get("/sync/deals", async (req, res) => {

  await syncDeals();

  res.json({
    success: true,
    message: "Deals synced successfully"
  });

});

router.get("/sync/contacts", async (req, res) => {

  await syncContacts();

  res.json({
    success: true,
    message: "contacts synced successfully"
  });

});

router.get("/sync/users", async (req, res) => {

  await syncUsers();

  res.json({
    success: true,
    message: "Users synced successfully"
  });

});

router.get("/sync/tasks", async (req, res) => {

  await syncTasks();

  res.json({
    success: true,
    message: "Tasks synced successfully"
  });

});

module.exports = router;