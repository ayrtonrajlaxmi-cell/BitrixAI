/*
const axios = require("axios");

async function formatResponse(
  question,
  data
) {

  try {

    const prompt = `
You are a CRM AI assistant.

Convert the CRM data into a concise,
professional business response.

User Question:
${question}

CRM Summary Data:
${JSON.stringify(data.slice(0, 5))}

Return a short business response.
`;

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "mistral",
        prompt,
        stream: false
      }
    );

    return response.data.response.trim();

  } catch (error) {

    console.error(
      "Formatter AI Error:"
    );

    console.error(error.message);

    return "Unable to format response";

  }

}

module.exports = {
  formatResponse
};
*/

function formatResponse(
  question,
  data
) {

 // if (!Array.isArray(data)) {

  //  return "No data found";
 // }

 if (!Array.isArray(data)) {

  // TOTAL REVENUE

  if (data.total_revenue !== undefined) {

    return `
Total Revenue:
₹${Number(
  data.total_revenue
).toLocaleString("en-IN")}
`;
  }

  // MONTHLY REVENUE

  if (data.monthly_revenue !== undefined) {

    return `
Monthly Revenue:
₹${Number(
  data.monthly_revenue
).toLocaleString("en-IN")}
`;
  }

  // WON DEALS

  if (data.won_deals !== undefined) {

    return `
Won Deals:
${data.won_deals}
`;
  }

  // LOST DEALS

  if (data.lost_deals !== undefined) {

    return `
Lost Deals:
${data.lost_deals}
`;
  }

  // PENDING TASKS

  if (data.pending_tasks !== undefined) {

    return `
Pending Tasks:
${data.pending_tasks}
`;
  }

  // AVG DEAL SIZE

  if (data.avg_deal_size !== undefined) {

    return `
Average Deal Size:
₹${Number(
  data.avg_deal_size
).toLocaleString("en-IN")}
`;
  }

  return "Analytics data generated.";
}

  if (data.length === 0) {

    return "No matching records found.";
  }

  // DEALS

  if (data[0].amount !== undefined) {

    const totalAmount =
      data.reduce(
        (sum, item) =>
          sum + Number(item.amount || 0),
        0
      );

    return `
Found ${data.length} deals.

Total Deal Value:
₹${totalAmount.toLocaleString("en-IN")}
`;
  }

  // TASKS

  if (data[0].priority !== undefined) {

    return `
Found ${data.length} tasks.
`;
  }

  // CONTACTS

  if (data[0].email !== undefined) {

    return `
Found ${data.length} contacts.
`;
  }

  // USERS

  if (data[0].designation !== undefined) {

    return `
Found ${data.length} users.
`;
  }

  return `
Found ${data.length} records.
`;

}

module.exports = {
  formatResponse
};