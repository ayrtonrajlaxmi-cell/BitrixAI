/* 12-05-2026

const express = require("express");

const router = express.Router();

const {
  executeIntent
} = require("../ai/query.service");

const authMiddleware =
require("../auth/auth.middleware");

const {
  askAI
} = require("../ai/ai.service");

// CHAT API

router.post(
  "/",
  authMiddleware,
  async (req, res) => {

    try {

      const {
        question
      } = req.body;

      if (!question) {

        return res.status(400).json({
          success: false,
          message: "Question required"
        });

      }

      // ASK AI

      const aiResponse = await askAI(
  question
);

const data = await executeIntent(
  aiResponse,
  req.user
);

const safeData = JSON.parse(
  JSON.stringify(
    data,
    (_, value) =>
      typeof value === "bigint"
        ? value.toString()
        : value
  )
);

      res.json({
        success: true,
        question,
        ai: aiResponse,
     //   intent,
        data: safeData
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);

module.exports = router;

*/

/* 15-05-2026
const express = require("express");

const router = express.Router();



const {
  buildQuery
} = require("../ai/queryBuilder");

const authMiddleware =
require("../auth/auth.middleware");

const {
  askAI
} = require("../ai/ai.service");






// CHAT API

router.post(
  "/",
  authMiddleware,
  async (req, res) => {

    try {

      const {
        question
      } = req.body;

      if (!question) {

        return res.status(400).json({
          success: false,
          message: "Question required"
        });

      }

      // GET PREVIOUS MEMORY

     // const memory =
     //   await getMemory(req.user.id);

      // ASK AI

    //  const aiResponse =
    //    await askAI(
    //      question,
     //     memory
     //   );

     let aiResponse;

// ======================
// FAST ANALYTICS ROUTING
// ======================

const lowerQuestion =
  question.toLowerCase();

  

// TOTAL REVENUE

if (
  lowerQuestion.includes(
    "total revenue"
  )
) {

  aiResponse = {

      operation: "aggregate",

    table: "deals",

    aggregation: "sum",

    field: "amount",

    filters: {
      status: "WON",
      date_range:
        "THIS_MONTH"
    }

  };

}

// AVG DEAL SIZE

else if (
  lowerQuestion.includes(
    "average deal size"
  )
) {

  aiResponse = {

  operation: "aggregate",

  table: "deals",

  aggregation: "avg",

  field: "amount",

  filters: {
    status: "WON"
  }

};

}


// COUNT WON DEALS

else if (
  lowerQuestion.includes(
    "count won deals"
  )
) {

  aiResponse = {

    operation: "aggregate",

    table: "deals",

    aggregation: "count",

    filters: {
      status: "WON"
    }

  };

}

// WON DEALS COUNT

// WON DEALS COUNT

else if (
  lowerQuestion.includes(
    "won deals"
  )
) {

  aiResponse = {

    table: "deals",

    filters: {
      status: "WON"
    },

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// SHOW TASKS OF USER

else if (
  lowerQuestion.includes(
    "tasks of"
  )
) {

  const parts =
    question.split("of");

  const userName =
    parts[1]?.trim();

  aiResponse = {

    table: "tasks",

    filters: {

      assigned_user:
        userName

    },

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// SHOW PENDING TASKS

else if (
  lowerQuestion.includes(
    "pending tasks"
  )
) {

  aiResponse = {

    table: "tasks",

    filters: {
      status: "PENDING"
    },

    limit: 5

  };

}

// SHOW HIGH PRIORITY TASKS

else if (
  lowerQuestion.includes(
    "high priority tasks"
  )
) {

  aiResponse = {

    table: "tasks",

    filters: {
      priority: "HIGH"
    },

    limit: 5

  };

}

// TASKS ASSIGNED TO USER

else if (
  lowerQuestion.includes(
    "tasks assigned to"
  )
) {

  const name =
    question
      .split("assigned to")[1]
      ?.trim();

  aiResponse = {

    table: "tasks",

    filters: {
      assigned_user: name
    },

    limit: 5

  };

}

// SHOW TASKS

else if (
  lowerQuestion.includes(
    "show tasks"
  ) ||
  lowerQuestion.includes(
    "latest tasks"
  )
) {

  aiResponse = {

    table: "tasks",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// DEALS ABOVE X

else if (
  lowerQuestion.includes(
    "deals above"
  )
) {

  const amount =
    lowerQuestion.match(/\d+/)?.[0];

  aiResponse = {

    table: "deals",

    filters: {
      amount_gt: amount
    },

    limit: 5

  };

}

// DEALS BELOW X

else if (
  lowerQuestion.includes(
    "deals below"
  )
) {

  const amount =
    lowerQuestion.match(/\d+/)?.[0];

  aiResponse = {

    table: "deals",

    filters: {
      amount_lt: amount
    },

    limit: 5

  };

}

// DEALS ASSIGNED TO USER

else if (
  lowerQuestion.includes(
    "deals assigned to"
  )
) {

  const name =
    question
      .split("assigned to")[1]
      ?.trim();

  aiResponse = {

    table: "deals",

    filters: {
      assigned_user: name
    },

    limit: 5

  };

}

// SHOW DEALS

else if (
  lowerQuestion.includes(
    "show deals"
  ) ||
  lowerQuestion.includes(
    "latest deals"
  )
) {

  aiResponse = {

    table: "deals",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// SHOW LEADS

// SHOW LEADS

else if (
  lowerQuestion.includes(
    "show leads"
  ) ||
  lowerQuestion.includes(
    "latest leads"
  )
) {

  aiResponse = {

    table: "leads",

    limit: 5,

    sort_by:
      "bitrix_created_at",

    sort_order: "desc"

  };

}

// SHOW CONTACTS

else if (
  lowerQuestion.includes(
    "show contacts"
  )
) {

  aiResponse = {

    table: "contacts",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// SHOW USERS

else if (
  lowerQuestion.includes(
    "show users"
  )
) {

  aiResponse = {

    table: "users",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// NORMAL AI

else {

  aiResponse =
    await askAI(question);

}

      // EXECUTE QUERY


      
     const data =
  await buildQuery(
    aiResponse,
    req.user
  );

  


      const safeData = JSON.parse(
        JSON.stringify(
          data,
          (_, value) =>
            typeof value === "bigint"
              ? value.toString()
              : value
        )
      );

      let formattedResponse = "";

// ARRAY RESPONSE

if (
  Array.isArray(safeData)
) {

  formattedResponse =
    `Found ${safeData.length} records`;

}

// OBJECT RESPONSE

else if (
  typeof safeData === "object"
) {

  formattedResponse =
    JSON.stringify(
      safeData,
      null,
      2
    );

}

      // SAVE MEMORY

    //  await saveMemory(
   //     req.user.id,
   //     question,
   //     aiResponse
    //  );

      // SAFE BIGINT SERIALIZATION

      

      res.json({
        success: true,
        question,
        ai: aiResponse,
        response: formattedResponse,
        data: safeData
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);

module.exports = router;



===============================================================
*/


const express = require("express");

const router = express.Router();



const {
  buildQuery
} = require("../ai/queryBuilder");

const authMiddleware =
require("../auth/auth.middleware");

const {
  askAI
} = require("../ai/ai.service");






// CHAT API

router.post(
  "/",
  authMiddleware,
  async (req, res) => {

    try {

      const {
        question
      } = req.body;

      if (!question) {

        return res.status(400).json({
          success: false,
          message: "Question required"
        });

      }

      // GET PREVIOUS MEMORY

     // const memory =
     //   await getMemory(req.user.id);

      // ASK AI

    //  const aiResponse =
    //    await askAI(
    //      question,
     //     memory
     //   );

     let aiResponse;

// ======================
// FAST ANALYTICS ROUTING
// ======================

const lowerQuestion =
  question.toLowerCase();

  const hasWords = (...words) =>
words.every(word =>
lowerQuestion.includes(word)
);

const extractUserName = () => {

const match =
question.match(
/assigned to (.+)$/i
) ||
question.match(
/tasks of (.+)$/i
) ||
question.match(
/deals of (.+)$/i
);

return match
? match[1].trim()
: null;

};

// ======================
// GREETINGS
// ======================

if (

  ["hi", "hello", "hey"].includes(
    lowerQuestion.trim()
  )

) {

  return res.json({

    success: true,

    question,

    data: {

      message:
        `Hello ${req.user.full_name || "Buddy"} 👋 How can I help you today?`

    }

  });

}
  
// ======================
// DATE / TIME
// ======================

else if (

  lowerQuestion.includes(
    "today date"
  ) ||

  lowerQuestion.includes(
    "today's date"
  ) ||

  lowerQuestion.includes(
    "what is today"
  )

) {

  return res.json({

    success: true,

    question,

    data: {

      today:
        new Date().toLocaleDateString(),

      time:
        new Date().toLocaleTimeString()

    }

  });

}


// TOTAL REVENUE

if (

lowerQuestion.includes(
"total revenue"
) ||

lowerQuestion.includes(
"how much revenue"
) ||

lowerQuestion.includes(
"monthly revenue"
)

)
 {

  aiResponse = {

      operation: "aggregate",

    table: "deals",

    aggregation: "sum",

    field: "amount",

    filters: {
      status: "WON",
      date_range:
        "THIS_MONTH"
    }

  };

}

// AVG DEAL SIZE

else if (
  lowerQuestion.includes(
    "average deal size"
  )
) {

  aiResponse = {

  operation: "aggregate",

  table: "deals",

  aggregation: "avg",

  field: "amount",

  filters: {
    status: "WON"
  }

};

}


// COUNT WON DEALS

else if (
  lowerQuestion.includes(
    "count won deals"
  )
) {

  aiResponse = {

    operation: "aggregate",

    table: "deals",

    aggregation: "count",

    filters: {
      status: "WON"
    }

  };

}

// WON DEALS COUNT

// WON DEALS COUNT

else if (

hasWords("won", "deals") ||

hasWords("deals", "won") ||

lowerQuestion.includes(
"which deals are won"
)

) {

let limit = 5;

const limitMatch =
question.match(/\d+/);

if (limitMatch) {
limit =
Number(limitMatch[0]);
}

aiResponse = {

table: "deals",

filters: {
  status: "WON"
},

limit,

sort_by: "amount",

sort_order: "desc"

};

}

// SHOW TASKS OF USER

else if (
  lowerQuestion.includes(
    "tasks of"
  )
) {

  const parts =
    question.split("of");

  const userName =
    parts[1]?.trim();

  aiResponse = {

    table: "tasks",

    filters: {

      assigned_user:
        userName

    },

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// SHOW PENDING TASKS

else if (
hasWords("pending", "tasks")
) {

const userName =
extractUserName();

aiResponse = {

table: "tasks",

filters: {

  status: "PENDING",

  ...(userName && {
    assigned_user:
      userName
  })

},

limit: 5

};

}

// SHOW HIGH PRIORITY TASKS

else if (
hasWords("high", "priority", "tasks")
) {

const userName =
extractUserName();

aiResponse = {

table: "tasks",

filters: {

  priority: "HIGH",

  ...(userName && {
    assigned_user:
      userName
  })

},

limit: 5

};

}

// TASKS ASSIGNED TO USER

else if (
  lowerQuestion.includes(
    "tasks assigned to"
  )
) {

  const name =
    question
      .split("assigned to")[1]
      ?.trim();

  aiResponse = {

    table: "tasks",

    filters: {
      assigned_user: name
    },

    limit: 5

  };

}

// SHOW TASKS

else if (
  lowerQuestion.includes(
    "show tasks"
  ) ||
  lowerQuestion.includes(
    "latest tasks"
  )
) {

  aiResponse = {

    table: "tasks",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// DEALS ABOVE X

else if (
  lowerQuestion.includes(
    "deals above"
  )
) {

  const amount =
    lowerQuestion.match(/\d+/)?.[0];

  aiResponse = {

    table: "deals",

    filters: {
      amount_gt: amount
    },

    limit: 5

  };

}

// DEALS BELOW X

else if (
  lowerQuestion.includes(
    "deals below"
  )
) {

  const amount =
    lowerQuestion.match(/\d+/)?.[0];

  aiResponse = {

    table: "deals",

    filters: {
      amount_lt: amount
    },

    limit: 5

  };

}

// DEALS ASSIGNED TO USER

else if (
  lowerQuestion.includes(
    "deals assigned to"
  )
) {

  const name =
    question
      .split("assigned to")[1]
      ?.trim();

  aiResponse = {

    table: "deals",

    filters: {
      assigned_user: name
    },

    limit: 5

  };

}

// TOP DEALS

else if (
  lowerQuestion.includes(
    "top"
  ) &&
  lowerQuestion.includes(
    "deals"
  )
) {

  const limitMatch =
    question.match(/\d+/);

  const limit =
    limitMatch
      ? Number(limitMatch[0])
      : 5;

  aiResponse = {

    table: "deals",

    filters: {},

    limit,

    sort_by: "amount",

    sort_order: "desc"

  };

}

// SHOW DEALS

else if (
  lowerQuestion.includes(
    "show deals"
  ) ||
  lowerQuestion.includes(
    "latest deals"
  )
) {

  aiResponse = {

    table: "deals",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

// SHOW LEADS

// SHOW LEADS

else if (
  lowerQuestion.includes(
    "show leads"
  ) ||
  lowerQuestion.includes(
    "latest leads"
  )
) {

  aiResponse = {

    table: "leads",

    limit: 5,

    sort_by:
      "bitrix_created_at",

    sort_order: "desc"

  };

}


// show department based details 

else if (
lowerQuestion.includes(
"employees in"
) &&
lowerQuestion.includes(
"department"
)
) {

const match =
question.match(
/employees in (.+) department/i
);

const departmentName =
match?.[1]?.trim();

console.log(
"DEPARTMENT NAME:"
);

console.log(
departmentName
);


aiResponse = {


table: "users",

filters: {
  department_name:
    departmentName
},

limit: 20


};

}


// SHOW CONTACTS

else if (
  lowerQuestion.includes(
    "show contacts"
  )
) {

  aiResponse = {

    table: "contacts",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}


// ======================
// HEAD OF DEPARTMENT
// ======================

else if (

  lowerQuestion.includes("head of") &&

  lowerQuestion.includes("department")

) {

  const match =
    question.match(
      /head of (.+) department/i
    );

  const departmentName =
    match?.[1]?.trim();

  console.log("DEPARTMENT:");
  console.log(departmentName);

  aiResponse = {

    table: "departments",

    filters: {
      department_name:
        departmentName
    },

    limit: 1

  };

}

// ======================
// USER DETAILS / PROFILE
// ======================

else if (

  lowerQuestion.includes("details of") ||
  lowerQuestion.includes("profile of") ||
  lowerQuestion.includes("user info of") ||
  lowerQuestion.includes("show user") ||
  lowerQuestion.includes("user ")

) {

  let userName = question

    .replace(/details of/gi, "")
    .replace(/profile of/gi, "")
    .replace(/user info of/gi, "")
    .replace(/show user/gi, "")
    .replace(/user/gi, "")
    .trim();

  console.log("EXTRACTED USER:");
  console.log(userName);

  aiResponse = {

    table: "users",

    filters: {
      search: userName
    },

    limit: 1,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

else if (

lowerQuestion.includes(
"show departments"
) ||

lowerQuestion.includes(
"all departments"
) ||

lowerQuestion.includes(
"list departments"
)

) {

aiResponse = {


table: "departments",

limit: 100,

sort_by: "created_at",

sort_order: "desc"


};

}



// SHOW USERS

else if (
  lowerQuestion.includes(
    "show users"
  )
) {

  aiResponse = {

    table: "users",

    limit: 5,

    sort_by: "created_at",

    sort_order: "desc"

  };

}

else if (

lowerQuestion.includes(
"top sales users"
) ||

lowerQuestion.includes(
"highest deals"
) ||

lowerQuestion.includes(
"highest revenue"
)

) {

aiResponse = {

operation: "groupBy",

table: "deals",

group_by:
  "assigned_user_id",

field: "amount",

limit: 5

};

}
// NORMAL AI

else {

  aiResponse =
    await askAI(question);

}

      // EXECUTE QUERY

console.log("AI RESPONSE:");
console.log(aiResponse);
      
     const data =
  await buildQuery(
    aiResponse,
    req.user
  );

  


      const safeData = JSON.parse(
        JSON.stringify(
          data,
          (_, value) =>
            typeof value === "bigint"
              ? value.toString()
              : value
        )
      );

      let formattedResponse = "";

// ARRAY RESPONSE

if (
  Array.isArray(safeData)
) {

  formattedResponse =
    `Found ${safeData.length} records`;

}

// OBJECT RESPONSE

else if (
  typeof safeData === "object"
) {

  formattedResponse =
    JSON.stringify(
      safeData,
      null,
      2
    );

}

      // SAVE MEMORY

    //  await saveMemory(
   //     req.user.id,
   //     question,
   //     aiResponse
    //  );

      // SAFE BIGINT SERIALIZATION

      

      res.json({
        success: true,
        question,
        ai: aiResponse,
        response: formattedResponse,
        data: safeData
      });

    } catch (error) {

  console.log("CHAT ERROR:");
  console.log(error);

  res.status(500).json({

    success: false,

    message: error.message,

    stack: error.stack

  });

}

  }
);

module.exports = router;