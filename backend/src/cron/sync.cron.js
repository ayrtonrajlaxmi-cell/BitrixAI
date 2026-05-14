const cron = require("node-cron");

const syncDeals = require("../services/dealsSync.service");
const syncLeads = require("../services/leadsSync.service");
const syncContacts = require("../services/contactsSync.service");
const syncUsers = require("../services/usersSync.service");
const syncTasks = require("../services/tasksSync.service");

// DEALS → Every 2 Hours

cron.schedule("0 */2 * * *", async () => {

  console.log("Running Deals Sync Cron");

  await syncDeals();

});

// LEADS → Every 2 Hours

cron.schedule("15 */2 * * *", async () => {

  console.log("Running Leads Sync Cron");

  await syncLeads();

});

// TASKS → Every 6 Hours

cron.schedule("30 */6 * * *", async () => {

  console.log("Running Tasks Sync Cron");

  await syncTasks();

});

// CONTACTS → Every 24 Hours

cron.schedule("45 0 * * *", async () => {

  console.log("Running Contacts Sync Cron");

  await syncContacts();

});

// USERS → Every 24 Hours

cron.schedule("0 1 * * *", async () => {

  console.log("Running Users Sync Cron");

  await syncUsers();

});

console.log("Cron jobs initialized");