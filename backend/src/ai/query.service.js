/*
const prisma = require("../config/db");

async function executeIntent(
  intent,
  user
) {

  switch (intent) {

    // DEALS

    case "GET_DEALS":

      return await prisma.deals.findMany({

        orderBy: {
          created_at: "desc"
        },

        take: 20
      });

    // TASKS

    case "GET_TASKS":

      return await prisma.tasks.findMany({

        orderBy: {
          created_at: "desc"
        },

        take: 20
      });

    // LEADS

    case "GET_LEADS":

      return await prisma.leads.findMany({

        orderBy: {
          created_at: "desc"
        },

        take: 20
      });

    // CONTACTS

    case "GET_CONTACTS":

      return await prisma.contacts.findMany({

        orderBy: {
          created_at: "desc"
        },

        take: 20
      });

    // USERS

    case "GET_USERS":

      // ONLY ADMIN CAN ACCESS USERS

      if (user.role !== "ADMIN") {

        throw new Error(
          "Access denied"
        );

      }

      return await prisma.users.findMany({

        select: {
          id: true,
          full_name: true,
          email: true,
          designation: true
        },

        take: 20
      });

    default:

      return {
        message:
          "Intent not supported yet"
      };

  }

}

module.exports = {
  executeIntent
};

*/

const prisma = require("../config/db");

const { DEAL_STATUS_MAP, TASK_STATUS_MAP } = require("./mappings");

async function executeIntent(
  aiResponse,
  user
) {

  const {
    intent,
    filters = {}
  } = aiResponse;

  switch (intent) {

    // ======================
    // DEALS
    // ======================

    case "GET_DEALS": {

      const where = {};

      // STATUS FILTER

    //  if (filters.status) {

     //   where.status = {
      //    contains:
       //     filters.status,
       //   mode: "insensitive"
       // };
   // }
       if (filters.status) {

  const mappedStatus =
    DEAL_STATUS_MAP[
      filters.status.toUpperCase()
    ] || filters.status;

  where.status = {
    contains: mappedStatus,
    mode: "insensitive"
  };

}

     

      // AMOUNT GT

      if (filters.amount_gt) {

        where.amount = {
          gte: Number(
            filters.amount_gt
          )
        };

      }

      // AMOUNT LT

      if (filters.amount_lt) {

        where.amount = {
          lte: Number(
            filters.amount_lt
          )
        };

      }

      return await prisma.deals.findMany({

  where,

  select: {

    id: true,

    title: true,

    status: true,

    amount: true,

    currency: true,

    created_at: true

  },

  orderBy: {
    created_at: "desc"
  },

  take: 5
});

    }

    // ======================
    // TASKS
    // ======================

    case "GET_TASKS": {

      const where = {};

      // STATUS
/*
      if (filters.status) {

        where.status = {
          contains:
            filters.status,
          mode: "insensitive"
        };

      }
*/
if (filters.status) {

  const mappedStatus =
    TASK_STATUS_MAP[
      filters.status.toUpperCase()
    ] || filters.status;

  where.status = {
    contains:
      mappedStatus,
    mode: "insensitive"
  };

}

      // PRIORITY

      if (filters.priority) {

        where.priority = {
          contains:
            filters.priority,
          mode: "insensitive"
        };

      }

      return await prisma.tasks.findMany({

  where,

  select: {

    id: true,

    title: true,

    status: true,

    priority: true,

    deadline: true

  },

  orderBy: {
    created_at: "desc"
  },

  take: 5
});

    }

    // ======================
    // LEADS
    // ======================

    case "GET_LEADS":

      return await prisma.leads.findMany({

  select: {

    id: true,

    full_name: true,

    email: true,

    status: true

  },

  orderBy: {
    created_at: "desc"
  },

  take: 5
});

    // ======================
    // CONTACTS
    // ======================

    case "GET_CONTACTS":

      return await prisma.contacts.findMany({

  select: {

    id: true,

    first_name: true,

    last_name: true,

    email: true

  },

  orderBy: {
    created_at: "desc"
  },

  take: 5
});

    // ======================
    // USERS
    // ======================

    case "GET_USERS":

      // RBAC

      if (user.role !== "ADMIN") {

        throw new Error(
          "Access denied"
        );

      }

      return await prisma.users.findMany({

        select: {
          id: true,
          full_name: true,
          email: true,
          designation: true
        },

        take: 20
      });

      // ======================
// TOTAL REVENUE
// ======================

case "GET_TOTAL_REVENUE": {

  const revenue =
    await prisma.deals.aggregate({

      _sum: {
        amount: true
      }
    });

  return {
    total_revenue:
      revenue._sum.amount || 0
  };

}

// ======================
// TOP DEALS
// ======================

case "GET_TOP_DEALS": {

  return await prisma.deals.findMany({

    where: {

      amount: {
        not: null
      }

    },

    select: {

      title: true,

      amount: true,

      status: true

    },

    orderBy: {
      amount: "desc"
    },

    take: 5
  });

}



// ======================
// PENDING TASKS COUNT
// ======================

case "GET_PENDING_TASKS_COUNT": {

  const count =
    await prisma.tasks.count({

      where: {
        status: {
          contains: "2"
        }
      }
    });

  return {
    pending_tasks: count
  };

}

// ======================
// TOP SALES USERS
// ======================

case "GET_TOP_SALES_USERS": {

  return await prisma.deals.groupBy({

    by: [
      "assigned_user_id"
    ],

    _count: {
      id: true
    },

    orderBy: {
      _count: {
        id: "desc"
      }
    },

    take: 5
  });

}

// ======================
// MONTHLY REVENUE
// ======================

case "GET_MONTHLY_REVENUE": {

  const startOfMonth =
    new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    );

  const revenue =
    await prisma.deals.aggregate({

      where: {

        created_at: {
          gte: startOfMonth
        },

        amount: {
          not: null
        }

      },

      _sum: {
        amount: true
      }

    });

  return {
    monthly_revenue:
      revenue._sum.amount || 0
  };

}

// ======================
// WON DEALS COUNT
// ======================

case "GET_WON_DEALS_COUNT": {

  const count =
    await prisma.deals.count({

      where: {

        status: {
          contains: "WON"
        }

      }

    });

  return {
    won_deals: count
  };

}

// ======================
// LOST DEALS COUNT
// ======================

case "GET_LOST_DEALS_COUNT": {

  const count =
    await prisma.deals.count({

      where: {

        status: {
          contains: "LOSE"
        }

      }

    });

  return {
    lost_deals: count
  };

}

// ======================
// OVERDUE TASKS
// ======================

case "GET_OVERDUE_TASKS": {

  return await prisma.tasks.findMany({

    where: {

      deadline: {
        lt: new Date()
      }

    },

    select: {

      title: true,

      deadline: true,

      status: true

    },

    take: 10
  });

}

// ======================
// AVERAGE DEAL SIZE
// ======================

case "GET_AVG_DEAL_SIZE": {

  const avg =
    await prisma.deals.aggregate({

      where: {

        amount: {
          not: null
        }

      },

      _avg: {
        amount: true
      }

    });

  return {
    avg_deal_size:
      avg._avg.amount || 0
  };

}

case "GET_REVENUE_TREND": {

  const revenueTrend =
    await prisma.deals.groupBy({

      by: ["created_at"],

      _sum: {
        amount: true
      }

    });

  return revenueTrend.map((item) => ({

    month:
      new Date(
        item.created_at
      ).toLocaleString(
        "default",
        {
          month: "short"
        }
      ),

    revenue:
      Number(
        item._sum.amount || 0
      )

  }));

}

    default:

      return {
        message:
          "Intent not supported yet"
      };

  }

}

module.exports = {
  executeIntent
};