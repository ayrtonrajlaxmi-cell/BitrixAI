const prisma = require("../config/db");

const bitrixClient =
require("../bitrix/bitrix.service");

const TENANT_ID =
"7f34d23f-ffcf-40e1-acf3-19556390c653";

async function syncDepartments() {

try {


console.log(
  "Starting departments sync..."
);

const response =
  await bitrixClient.get(
    "department.get",
    {
      params: {}
    }
  );

const departments =
  response.data.result;

console.log(
  `Fetched departments: ${departments.length}`
);

for (const dept of departments) {

  await prisma.departments.upsert({

    where: {
      bitrix_department_id:
        Number(dept.ID)
    },

    update: {

      name:
        dept.NAME,

      parent_id:
        dept.PARENT
          ? Number(dept.PARENT)
          : null,

      head_user_id:
        dept.UF_HEAD
          ? Number(dept.UF_HEAD)
          : null,

      updated_at:
        new Date()

    },

    create: {

      tenant_id:
        TENANT_ID,

      bitrix_department_id:
        Number(dept.ID),

      name:
        dept.NAME,

      parent_id:
        dept.PARENT
          ? Number(dept.PARENT)
          : null,

      head_user_id:
        dept.UF_HEAD
          ? Number(dept.UF_HEAD)
          : null

    }

  });

}

console.log(
  "Departments sync completed"
);


} catch (error) {


console.error(
  "Departments sync error:"
);

console.error(
  error.response?.data ||
  error.message
);


}

}

module.exports =
syncDepartments;
