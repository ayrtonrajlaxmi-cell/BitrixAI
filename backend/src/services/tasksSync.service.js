const prisma = require("../config/db");
const bitrixClient = require("../bitrix/bitrix.service");

const TENANT_ID = "7f34d23f-ffcf-40e1-acf3-19556390c653";

async function syncTasks() {

  try {

    console.log("Starting tasks sync...");

    const lastSync = await prisma.sync_logs.findFirst({
  where: {
    tenant_id: TENANT_ID,
    module_name: "tasks",
    sync_status: "SUCCESS"
  },
  orderBy: {
    sync_completed_at: "desc"
  }
});

let lastSyncTime;

if (lastSync) {

  lastSyncTime = lastSync.sync_completed_at;

} else {

  // FIRST SYNC → LAST 60 DAYS

  lastSyncTime = new Date(
    Date.now() - 60 * 24 * 60 * 60 * 1000
  );

}

console.log("Fetching tasks updated after:");

console.log(lastSyncTime);


    let start = 0;
    let hasMore = true;
    let totalFetched = 0;

    while (hasMore) {

      // FETCH TASKS

      const response = await bitrixClient.get(
        "tasks.task.list.json",
        {
          params: {

  start: start,

  filter: {
    '>=CHANGED_DATE': lastSyncTime.toISOString()
  }
}
        }
      );

const tasks =
  response.data.result?.tasks || [];
  
      console.log(`Fetched tasks batch: ${tasks.length}`);

      totalFetched += tasks.length;

      for (const task of tasks) {

        await prisma.tasks.upsert({

          where: {
            bitrix_task_id: Number(task.id)
          },

          update: {

            title: task.title || null,

            description: task.description || null,

            status: task.status || null,

            priority: task.priority || null,

            responsible_user_id: task.responsibleId
              ? Number(task.responsibleId)
              : null,

            creator_user_id: task.createdBy
              ? Number(task.createdBy)
              : null,

            deadline: task.deadline
              ? new Date(task.deadline)
              : null,

            bitrix_updated_at: task.changedDate
              ? new Date(task.changedDate)
              : null,

            raw_data: task,

            updated_at: new Date()
          },

          create: {

            tenant_id: TENANT_ID,

            bitrix_task_id: Number(task.id),

            title: task.title || null,

            description: task.description || null,

            status: task.status || null,

            priority: task.priority || null,

            responsible_user_id: task.responsibleId
              ? Number(task.responsibleId)
              : null,

            creator_user_id: task.createdBy
              ? Number(task.createdBy)
              : null,

            deadline: task.deadline
              ? new Date(task.deadline)
              : null,

            bitrix_created_at: task.createdDate
              ? new Date(task.createdDate)
              : null,

            bitrix_updated_at: task.changedDate
              ? new Date(task.changedDate)
              : null,

            raw_data: task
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

        module_name: "tasks",

        records_fetched: totalFetched,

        records_updated: totalFetched,

        sync_started_at: lastSyncTime,

        sync_completed_at: new Date(),

        sync_status: "SUCCESS"
      }
    });

    console.log("Tasks sync completed");

    console.log(`Total tasks synced: ${totalFetched}`);

  } catch (error) {

    console.error("Tasks sync error:");

    console.error(
      error.response?.data || error.message
    );

    await prisma.sync_logs.create({

      data: {

        tenant_id: TENANT_ID,

        module_name: "tasks",

        sync_status: "FAILED",

        error_message: JSON.stringify(
          error.response?.data || error.message
        ),

        sync_completed_at: new Date()
      }
    });

  }
}

module.exports = syncTasks;