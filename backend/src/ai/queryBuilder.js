/*14-05-2026

const prisma =
  require("../config/db");

const {
  DEAL_STATUS_MAP,
  TASK_STATUS_MAP
} = require("./mappings");

async function buildQuery(
  aiResponse,
  user
) {

  const {
    table,
    filters = {},
    limit = 5
  } = aiResponse;

  // SECURITY

  const allowedTables = [

    "deals",

    "tasks",

    "leads",

    "contacts",

    "users"

  ];

  if (
    !allowedTables.includes(table)
  ) {

    throw new Error(
      "Invalid table"
    );

  }

  // RBAC

  if (
    table === "users" &&
    user.role !== "ADMIN"
  ) {

    throw new Error(
      "Access denied"
    );

  }

  const where = {};

  // ======================
  // DEALS
  // ======================

  if (table === "deals") {

    // STATUS

    if (filters.status) {

      const mappedStatus =

        DEAL_STATUS_MAP[
          filters.status.toUpperCase()
        ] ||

        filters.status;

      where.status = {

        contains:
          mappedStatus,

        mode:
          "insensitive"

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

  }

  // ======================
  // TASKS
  // ======================

  if (table === "tasks") {

    // STATUS

    if (filters.status) {

      const mappedStatus =

        TASK_STATUS_MAP[
          filters.status.toUpperCase()
        ] ||

        filters.status;

      where.status = {

        contains:
          mappedStatus,

        mode:
          "insensitive"

      };

    }

    // PRIORITY

    if (filters.priority) {

      where.priority = {

        contains:
          filters.priority,

        mode:
          "insensitive"

      };

    }

  }

  // ======================
  // SEARCH
  // ======================

  if (filters.search) {

    if (table === "deals") {

      where.title = {

        contains:
          filters.search,

        mode:
          "insensitive"

      };

    }

    if (table === "tasks") {

      where.title = {

        contains:
          filters.search,

        mode:
          "insensitive"

      };

    }

  }

  // ======================
  // EXECUTE QUERY
  // ======================

  const result =
    await prisma[table].findMany({

      where,

      take: Number(limit),

      orderBy: {

        created_at:
          "desc"

      }

    });

  return result;

}

module.exports = {
  buildQuery
};

*/


const prisma =
  require("../config/db");

const {
  DEAL_STATUS_MAP,
  TASK_STATUS_MAP
} = require("./mappings");

async function buildQuery(
  aiResponse,
  user
) {

  const {

  table,

  filters = {},

  limit = 5,

  sort_by = "created_at",

  sort_order = "desc",

  operation,

  aggregation,

  field,

  group_by

} = aiResponse;

  // SECURITY

  const allowedTables = [

    "deals",

    "tasks",

    "leads",

    "contacts",

    "users"

  ];

  if (
    !allowedTables.includes(table)
  ) {

    throw new Error(
      "Invalid table"
    );

  }

  // RBAC

  if (
    table === "users" &&
    user.role !== "ADMIN"
  ) {

    throw new Error(
      "Access denied"
    );

  }

  const where = {};

  // ======================
  // DEALS
  // ======================

  if (table === "deals") {

    // STATUS

    if (filters.status) {

      const mappedStatus =

        DEAL_STATUS_MAP[
          filters.status.toUpperCase()
        ] ||

        filters.status;

      where.status = {

        contains:
          mappedStatus,

        mode:
          "insensitive"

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

    // AMOUNT LT

if (filters.amount_lt) {

  where.amount = {

    lte: Number(
      filters.amount_lt
    )

  };

}

// ASSIGNED USER

if (filters.assigned_user) {

  where.assigned_user = {

    full_name: {

      contains:
        filters.assigned_user,

      mode:
        "insensitive"

    }

  };

}

  }

  // ======================
  // TASKS
  // ======================

  if (table === "tasks") {

    // STATUS

    if (filters.status) {

      const mappedStatus =

        TASK_STATUS_MAP[
          filters.status.toUpperCase()
        ] ||

        filters.status;

      where.status = {

        contains:
          mappedStatus,

        mode:
          "insensitive"

      };

    }

    // PRIORITY

    // PRIORITY

if (filters.priority) {

  let priorityValue =
    filters.priority;

  // MAP HUMAN PRIORITIES

  if (
    filters.priority
      .toUpperCase() ===
    "HIGH"
  ) {

    priorityValue = "1";

  }

  if (
    filters.priority
      .toUpperCase() ===
    "MEDIUM"
  ) {

    priorityValue = "2";

  }

  if (
    filters.priority
      .toUpperCase() ===
    "LOW"
  ) {

    priorityValue = "3";

  }

  where.priority = {

    equals:
      priorityValue

  };

}

// RESPONSIBLE USER

if (filters.assigned_user) {

  where.responsible_user = {

    full_name: {

      contains:
        filters.assigned_user,

      mode:
        "insensitive"

    }

  };

}

  }

  // ======================
  // SEARCH
  // ======================

  if (filters.search) {

    if (table === "deals") {

      where.title = {

        contains:
          filters.search,

        mode:
          "insensitive"

      };

    }

    if (table === "tasks") {

      where.title = {

        contains:
          filters.search,

        mode:
          "insensitive"

      };

    }

  }

  // ======================
  // EXECUTE QUERY
  // ======================


  // ======================
// DATE RANGE
// ======================

if (filters.date_range) {

  // TODAY

  if (
    filters.date_range ===
    "TODAY"
  ) {

    const start =
      new Date();

    start.setHours(
      0, 0, 0, 0
    );

    where.created_at = {

      gte: start

    };

  }

  // THIS MONTH

  if (
    filters.date_range ===
    "THIS_MONTH"
  ) {

    const start =
      new Date();

    start.setDate(1);

    start.setHours(
      0, 0, 0, 0
    );

    where.created_at = {

      gte: start

    };

  }

}


  const query = {

  where,

  take: Number(limit),

  orderBy: {

    [sort_by]:
      sort_order

  }

};

// CLEAN DEALS

if (table === "deals") {

  query.select = {

  title: true,

  amount: true,

  status: true,

  currency: true,

  created_at: true,

  assigned_user: {

    select: {

      full_name: true,

      email: true

    }

  }

};

}


if (table === "users") {

  query.select = {

    full_name: true,

    email: true,

    designation: true,

    department: true,

    is_active: true

  };

}

if (table === "contacts") {

  query.select = {

    first_name: true,

    last_name: true,

    email: true,

    phone: true,

    company_name: true

  };

}

// CLEAN TASKS

if (table === "tasks") {

  query.select = {

  title: true,

  status: true,

  priority: true,

  deadline: true,

  responsible_user: {

    select: {

      full_name: true,

      email: true

    }

  }

};

}

// CLEAN LEADS

// CLEAN LEADS

if (table === "leads") {

  query.select = {

    title: true,

    name: true,

    email: true,

    phone: true,

    status: true,

    amount: true,

    bitrix_created_at: true

  };

}



// ======================
// AGGREGATIONS
// ======================
// ======================
// UNIVERSAL QUERY ENGINE
// ======================

// COUNT

if (
  operation === "aggregate" &&
  aggregation === "count"
) {

  const total =
    await prisma[table]
      .count({
        where
      });

  return {
    count: total
  };

}

// SUM

if (
  operation === "aggregate" &&
  aggregation === "sum"
) {

  const result =
    await prisma[table]
      .aggregate({

        where,

        _sum: {
          [field]: true
        }

      });

  return {
    total:
      result._sum[field] || 0
  };

}

// AVG

if (
  operation === "aggregate" &&
  aggregation === "avg"
) {

  const result =
    await prisma[table]
      .aggregate({

        where,

        _avg: {
          [field]: true
        }

      });

  return {
    average:
      result._avg[field] || 0
  };

}

// GROUP BY

if (
  operation === "groupBy"
) {

  const result =
    await prisma[table]
      .groupBy({

        by: [group_by],

        where,

        _sum: {
          [field]: true
        },

        orderBy: {
          _sum: {
            [field]:
              "desc"
          }
        },

        take: limit

      });

  return result;

}

// DEFAULT FIND MANY

const result =
  await prisma[table]
    .findMany(query);

return result;

}

module.exports = {
  buildQuery
};



