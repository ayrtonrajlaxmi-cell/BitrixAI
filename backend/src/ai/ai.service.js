
/*
const axios = require("axios");

async function askAI(question) {

  try {

    const prompt = `
You are a CRM AI assistant.

Convert the user question into ONE intent only.

Possible intents:

GET_DEALS
GET_TASKS
GET_LEADS
GET_CONTACTS
GET_USERS

Only return the intent name.

User Question:
${question}
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "mistral",
        prompt: prompt,
        stream: false
      }
    );

    return response.data.response.trim();

  } catch (error) {

    console.error("AI Error:");

    console.error(error.message);

    throw new Error("AI service failed");

  }

}

module.exports = {
  askAI
};
*/

/* 12-05-2026

const axios = require("axios");

async function askAI(question) {

  try {

    const prompt = `
You are an AI CRM assistant.

Analyze the user question and return ONLY valid JSON.

Possible intents:

GET_DEALS
GET_TASKS
GET_LEADS
GET_CONTACTS
GET_USERS

Possible filters:

status
assigned_user
date_range
amount_gt
amount_lt
priority

Examples:

Question:
Show closed deals

Response:
{
  "intent": "GET_DEALS",
  "filters": {
    "status": "CLOSED"
  }
}

Question:
Show high value deals

Response:
{
  "intent": "GET_DEALS",
  "filters": {
    "amount_gt": 100000
  }
}

Question:
Pending tasks

Response:
{
  "intent": "GET_TASKS",
  "filters": {
    "status": "PENDING"
  }
}

Now analyze this question:

${question}

Return ONLY JSON.
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "mistral",
        prompt: prompt,
        stream: false
      }
    );

    let aiText =
      response.data.response.trim();

    // REMOVE MARKDOWN IF EXISTS

    aiText = aiText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed =
      JSON.parse(aiText);

    return parsed;

  } catch (error) {

    console.error("AI Error:");

    console.error(error.message);

    throw new Error(
      "AI parsing failed"
    );

  }

}

module.exports = {
  askAI
};

*/



/* 14-05-2026

const axios = require("axios");

async function askAI(
  question,
  memory = []
) {

  try {

    const prompt = `
You are an AI CRM assistant.

Analyze the user question and return ONLY valid JSON.

Possible intents:

GET_DEALS
GET_TASKS
GET_LEADS
GET_CONTACTS
GET_USERS

GET_TOTAL_REVENUE
GET_TOP_DEALS
GET_PENDING_TASKS_COUNT
GET_TOP_SALES_USERS

GET_MONTHLY_REVENUE
GET_WON_DEALS_COUNT
GET_LOST_DEALS_COUNT
GET_OVERDUE_TASKS
GET_AVG_DEAL_SIZE

GET_REVENUE_TREND

Possible filters:

status
assigned_user
date_range
amount_gt
amount_lt
priority

Examples:

Question:
Show closed deals

Response:
{
  "intent": "GET_DEALS",
  "filters": {
    "status": "CLOSED"
  }
}

Question:
Show high value deals

Response:
{
  "intent": "GET_DEALS",
  "filters": {
    "amount_gt": 100000
  }
}

Question:
Pending tasks

Response:
{
  "intent": "GET_TASKS",
  "filters": {
    "status": "PENDING"
  }
}

Question:
What is total revenue?

Response:
{
  "intent": "GET_TOTAL_REVENUE",
  "filters": {}
}

Question:
Top deals

Response:
{
  "intent": "GET_TOP_DEALS",
  "filters": {}
}

Question:
How many pending tasks?

Response:
{
  "intent": "GET_PENDING_TASKS_COUNT",
  "filters": {}
}

Question:
Top sales users

Response:
{
  "intent": "GET_TOP_SALES_USERS",
  "filters": {}
}

Question:
Revenue this month

Response:
{
  "intent": "GET_MONTHLY_REVENUE",
  "filters": {}
}

Question:
Won deals this month

Response:
{
  "intent": "GET_WON_DEALS_COUNT",
  "filters": {}
}

Question:
Lost deals this month

Response:
{
  "intent": "GET_LOST_DEALS_COUNT",
  "filters": {}
}

Question:
Overdue tasks

Response:
{
  "intent": "GET_OVERDUE_TASKS",
  "filters": {}
}

Question:
Average deal size

Response:
{
  "intent": "GET_AVG_DEAL_SIZE",
  "filters": {}
}

Question:
Show revenue trend

Response:
{
  "intent": "GET_REVENUE_TREND",
  "filters": {}
}


Previous conversation:

${JSON.stringify(memory)}

Now analyze this question:

${question}

Return ONLY VALID JSON.
Do not add explanations.
Do not add markdown.
Do not add text before or after JSON.
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "mistral",
        prompt: prompt,
        stream: false
      }
    );

    let aiText =
      response.data.response.trim();

    // REMOVE MARKDOWN IF EXISTS

    aiText = aiText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

   // const parsed =
   //   JSON.parse(aiText);

   // return parsed;
   try {

  const parsed =
    JSON.parse(aiText);

  return parsed;

} catch (parseError) {

  console.error(
    "INVALID AI JSON:"
  );

  console.error(aiText);

  return {

    intent: "GET_DEALS",

    filters: {}

  };

}

  } catch (error) {

    console.error("AI Error:");

    console.error(error.message);

    throw new Error(
      "AI parsing failed"
    );

  }

}

module.exports = {
  askAI
};

*/

const axios = require("axios");

async function askAI(question) {

  try {

    const prompt = `
You are an AI CRM assistant.

Analyze the user question and return ONLY valid JSON.

Available CRM tables:

deals
tasks
leads
contacts
users
departments

Possible filters:

status
priority
amount_gt
amount_lt
date_range
assigned_user
created_by
search
limit
sort_by
sort_order

Examples:

Question:
Show closed deals

Response:
{
  "table": "deals",
  "filters": {
    "status": "WON"
  },
  "limit": 5
}

Question:
Show high value deals

Response:
{
  "table": "deals",
  "filters": {
    "amount_gt": 100000
  },
  "limit": 5
}

Question:
Pending tasks

Response:
{
  "table": "tasks",
  "filters": {
    "status": "PENDING"
  },
  "limit": 5
}

Question:
Show overdue high priority tasks

Response:
{
  "table": "tasks",
  "filters": {
    "priority": "HIGH",
    "status": "PENDING"
  },
  "limit": 5
}

Question:
Show leads

Response:
{
  "table": "leads",
  "filters": {},
  "limit": 5
}

Question:
Show contacts

Response:
{
  "table": "contacts",
  "filters": {},
  "limit": 5
}

Question:
Show users

Response:
{
  "table": "users",
  "filters": {},
  "limit": 5
}

Question:
Show deals created this month

Response:
{
  "table": "deals",
  "filters": {
    "date_range": "THIS_MONTH"
  },
  "limit": 5
}


Question:
Today's top 5 deals

Response:
{
  "table": "deals",
  "filters": {
    "date_range": "TODAY"
  },
  "limit": 5,
  "sort_by": "amount",
  "sort_order": "desc"
}

Question:
Total revenue this month

Response:
{
  "table": "deals",
  "aggregation": "sum",
  "field": "amount",
  "filters": {
    "status": "WON",
    "date_range": "THIS_MONTH"
  }
}

Question:
Average deal size

Response:
{
  "table": "deals",
  "aggregation": "avg",
  "field": "amount"
}

Question:
Won deals count

Response:
{
  "table": "deals",
  "aggregation": "count",
  "filters": {
    "status": "WON"
  }
}

Question:
Top sales users

Response:
{
  "table": "deals",
  "aggregation": "groupBy",
  "group_by": "assigned_user_id",
  "field": "amount",
  "filters": {
    "status": "WON"
  }
}
  
Examples:

Question:
Show top 10 won deals this month

Response:
{
  "table": "deals",
  "operation": "findMany",
  "filters": {
    "status": "WON",
    "date_range": "THIS_MONTH"
  },
  "sort_by": "amount",
  "sort_order": "desc",
  "limit": 10
}

Question:
Total revenue this month

Response:
{
  "table": "deals",
  "operation": "aggregate",
  "aggregation": "sum",
  "field": "amount",
  "filters": {
    "status": "WON",
    "date_range": "THIS_MONTH"
  }
}

Question:
Average deal size

Response:
{
  "table": "deals",
  "operation": "aggregate",
  "aggregation": "avg",
  "field": "amount"
}

Question:
Top sales users

Response:
{
  "table": "deals",
  "operation": "groupBy",
  "group_by": "assigned_user_id",
  "aggregation": "sum",
  "field": "amount",
  "filters": {
    "status": "WON"
  },
  "limit": 5
}

Question:
Show overdue high priority tasks

Response:
{
  "table": "tasks",
  "operation": "findMany",
  "filters": {
    "priority": "HIGH",
    "status": "PENDING",
    "date_range": "OVERDUE"
  }
}

Multilingual Examples:

Question:
top deals dikhao

Response:
{
  "table": "deals",
  "filters": {},
  "limit": 5,
  "sort_by": "amount",
  "sort_order": "desc"
}

Question:
mujhe pending tasks batao

Response:
{
  "table": "tasks",
  "filters": {
    "status": "PENDING"
  },
  "limit": 5
}

Question:
HR department ka head kaun hai

Response:
{
  "table": "departments",
  "filters": {
    "department_name": "HR"
  },
  "limit": 1
}

Question:
sales department me employees dikhao

Response:
{
  "table": "users",
  "filters": {
    "department_name": "Sales"
  },
  "limit": 20
}

Question:
highest revenue kisne generate kiya

Response:
{
  "table": "deals",
  "operation": "groupBy",
  "group_by": "assigned_user_id",
  "aggregation": "sum",
  "field": "amount",
  "filters": {
    "status": "WON"
  },
  "limit": 5
}

Question:
aaj ke top deals dikhao

Response:
{
  "table": "deals",
  "filters": {
    "date_range": "TODAY"
  },
  "limit": 5,
  "sort_by": "amount",
  "sort_order": "desc"
}
  

Question:
Show deals

Response:
{
  "table": "deals",
  "filters": {},
  "limit": 5,
  "sort_by": "created_at",
  "sort_order": "desc"
}

Question:
Show latest deals

Response:
{
  "table": "deals",
  "filters": {},
  "limit": 5,
  "sort_by": "created_at",
  "sort_order": "desc"
}

Question:
Show top 5 deals

Response:
{
  "table": "deals",
  "filters": {},
  "limit": 5,
  "sort_by": "amount",
  "sort_order": "desc"
}

Question:
Show high priority tasks

Response:
{
  "table": "tasks",
  "filters": {
    "priority": "HIGH"
  },
  "limit": 5
}

Question:
Show leads

Response:
{
  "table": "leads",
  "filters": {},
  "limit": 5
}

Question:
Show latest leads

Response:
{
  "table": "leads",
  "filters": {},
  "limit": 5,
  "sort_by": "created_at",
  "sort_order": "desc"
}
  
Now analyze this question:

${question}

CRITICAL RULES:

1. Return ONLY valid JSON
2. Always close all brackets
3. Never return incomplete JSON
4. Never explain
5. Never use markdown
6. Never skip closing braces
7. Output must be parseable by JSON.parse()

Return ONLY JSON.
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
  model: "phi3",

  prompt,

  stream: false,

  options: {

    temperature: 0,

    num_predict: 60,

    top_k: 10,

    top_p: 0.5

  }
}
    );

    let aiText =
      response.data.response.trim();

    // REMOVE MARKDOWN

    aiText = aiText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    try {

      if (!aiText.endsWith("}")) {

  aiText += "}";

}

      const parsed =
        JSON.parse(aiText);

      return parsed;

    } catch (parseError) {

      console.error(
        "INVALID AI JSON:"
      );

      console.error(aiText);

      return {

        table: "deals",

        filters: {},

        limit: 20

      };

    }

  } catch (error) {

    console.error("AI Error:");

    console.error(error.message);

    throw new Error(
      "AI parsing failed"
    );

  }

}

module.exports = {
  askAI
};