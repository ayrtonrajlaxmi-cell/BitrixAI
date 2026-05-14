const CRM_SCHEMA = {

  deals: {

    table: "deals",

    fields: [

      "title",

      "status",

      "amount",

      "currency",

      "created_at"

    ]

  },

  tasks: {

    table: "tasks",

    fields: [

      "title",

      "status",

      "priority",

      "deadline"

    ]

  },

  leads: {

    table: "leads",

    fields: [

      "full_name",

      "email",

      "status"

    ]

  },

  contacts: {

    table: "contacts",

    fields: [

      "first_name",

      "last_name",

      "email"

    ]

  },

  users: {

    table: "users",

    fields: [

      "full_name",

      "email",

      "designation"

    ]

  }

};

module.exports = {
  CRM_SCHEMA
};