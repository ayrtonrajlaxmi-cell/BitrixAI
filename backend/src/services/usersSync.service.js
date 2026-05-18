const prisma = require("../config/db");
const bitrixClient = require("../bitrix/bitrix.service");

const TENANT_ID = "7f34d23f-ffcf-40e1-acf3-19556390c653";

async function syncUsers() {

  try {

    console.log("Starting users sync...");

    let start = 0;
    let hasMore = true;
    let totalFetched = 0;

    while (hasMore) {

      // FETCH USERS FROM BITRIX

      const response = await bitrixClient.get(
        "user.get.json",
        {
          params: {

  start: start,

  select: [
    "ID",
    "NAME",
    "LAST_NAME",
    "EMAIL",
    "PERSONAL_MOBILE",
    "WORK_PHONE",
    "PERSONAL_PHOTO",
    "WORK_POSITION",
    "UF_DEPARTMENT",
    "ACTIVE"
  ]

}
        }
      );

      const users = response.data.result;

      console.log(`Fetched users batch: ${users.length}`);

      totalFetched += users.length;

      for (const user of users) {

        if (
  `${user.NAME} ${user.LAST_NAME}`
    .toLowerCase()
    .includes("sudhir")
) {

  console.log("SUDHIR DATA:");
  console.log(user);

}

        console.log("BITRIX USER DATA:");
  console.log(user);

        // FULL NAME

        const fullName = [
          user.NAME,
          user.LAST_NAME
        ]
          .filter(Boolean)
          .join(" ");

        // DEPARTMENT

        let department = null;

        if (
          user.UF_DEPARTMENT &&
          Array.isArray(user.UF_DEPARTMENT) &&
          user.UF_DEPARTMENT.length > 0
        ) {
          department = user.UF_DEPARTMENT.join(",");
        }

        await prisma.users.upsert({

          where: {
            bitrix_user_id: Number(user.ID)
          },

          update: {

  bitrix_user_id: Number(user.ID),

  full_name: fullName || "Unknown",

  email:
  user.EMAIL?.trim()
    ? user.EMAIL.trim()
    : `user_${user.ID}@temp.local`,

 phone: (
  user.PERSONAL_MOBILE ||
  user.WORK_PHONE ||
  ""
).substring(0, 50),

  profile_image:
    user.PERSONAL_PHOTO ||
    null,

  department: department,

  designation: (
  user.WORK_POSITION || ""
).substring(0, 255),

  is_active:
    user.ACTIVE === true ||
    user.ACTIVE === "Y",

  updated_at: new Date()

},

          create: {

  tenant_id: TENANT_ID,

  role_id: null,

  bitrix_user_id:
    Number(user.ID),

  full_name:
    fullName || "Unknown",

  email:
  user.EMAIL?.trim()
    ? user.EMAIL.trim()
    : `user_${user.ID}@temp.local`,

  phone: (
  user.PERSONAL_MOBILE ||
  user.WORK_PHONE ||
  ""
).substring(0, 50),

  profile_image:
    user.PERSONAL_PHOTO ||
    null,

  password_hash:
    "TEMP_AUTH",

  department:
    department,

  designation: (
  user.WORK_POSITION || ""
).substring(0, 255),

  is_active:
    user.ACTIVE === true ||
    user.ACTIVE === "Y"

}
        });

      }

      // PAGINATION

      if (response.data.next >= 0) {

        start = response.data.next;

      } else {

        hasMore = false;

      }

    }

    // STORE SYNC LOG

    await prisma.sync_logs.create({

      data: {

        tenant_id: TENANT_ID,

        module_name: "users",

        records_fetched: totalFetched,

        records_updated: totalFetched,

        sync_started_at: new Date(),

        sync_completed_at: new Date(),

        sync_status: "SUCCESS"
      }
    });

    console.log("Users sync completed");

    console.log(`Total users synced: ${totalFetched}`);

  } catch (error) {

    console.error("Users sync error:");

    console.error(
      error.response?.data || error.message
    );

    await prisma.sync_logs.create({

      data: {

        tenant_id: TENANT_ID,

        module_name: "users",

        sync_status: "FAILED",

        error_message: JSON.stringify(
          error.response?.data || error.message
        ),

        sync_completed_at: new Date()
      }
    });

  }
}

module.exports = syncUsers;