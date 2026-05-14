const prisma = require("../config/db");
const bitrixClient = require("../bitrix/bitrix.service");

const TENANT_ID = "7f34d23f-ffcf-40e1-acf3-19556390c653";

async function syncLeads() {

  try {

    console.log("Starting incremental leads sync...");

    // GET LAST SYNC

    const lastSync = await prisma.sync_logs.findFirst({
      where: {
        tenant_id: TENANT_ID,
        module_name: "leads",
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

      lastSyncTime = new Date(
        Date.now() - 60 * 24 * 60 * 60 * 1000
      );

    }

    console.log("Fetching leads updated after:");

    console.log(lastSyncTime);

    let start = 0;
    let hasMore = true;
    let totalFetched = 0;

    while (hasMore) {

      const response = await bitrixClient.get(
        "crm.lead.list.json",
        {
          params: {

            start: start,

            filter: {
              ">=DATE_MODIFY": lastSyncTime.toISOString()
            }
          }
        }
      );

      const leads = response.data.result;

      console.log(`Fetched batch: ${leads.length}`);

      totalFetched += leads.length;

      // PROCESS LEADS

      for (const lead of leads) {

        await prisma.leads.upsert({

          where: {
            bitrix_lead_id: Number(lead.ID)
          },

          update: {

            title: lead.TITLE,

            status: lead.STATUS_ID,

            amount: lead.OPPORTUNITY
              ? parseFloat(lead.OPPORTUNITY)
              : null,

            name: lead.NAME || null,

            assigned_user_id: lead.ASSIGNED_BY_ID
              ? Number(lead.ASSIGNED_BY_ID)
              : null,

            bitrix_updated_at: lead.DATE_MODIFY
              ? new Date(lead.DATE_MODIFY)
              : null,

            raw_data: lead,

            updated_at: new Date()
          },

          create: {

            tenant_id: TENANT_ID,

            bitrix_lead_id: Number(lead.ID),

            title: lead.TITLE,

            status: lead.STATUS_ID,

            amount: lead.OPPORTUNITY
              ? parseFloat(lead.OPPORTUNITY)
              : null,

            name: lead.NAME || null,

            assigned_user_id: lead.ASSIGNED_BY_ID
              ? Number(lead.ASSIGNED_BY_ID)
              : null,

            bitrix_created_at: lead.DATE_CREATE
              ? new Date(lead.DATE_CREATE)
              : null,

            bitrix_updated_at: lead.DATE_MODIFY
              ? new Date(lead.DATE_MODIFY)
              : null,

            raw_data: lead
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

        module_name: "leads",

        records_fetched: totalFetched,

        records_updated: totalFetched,

        sync_started_at: lastSyncTime,

        sync_completed_at: new Date(),

        sync_status: "SUCCESS"
      }
    });

    console.log("Incremental leads sync completed");

    console.log(`Total fetched: ${totalFetched}`);

  } catch (error) {

    console.error("Leads sync error:");

    console.error(error.response?.data || error.message);

    await prisma.sync_logs.create({

      data: {

        tenant_id: TENANT_ID,

        module_name: "leads",

        sync_status: "FAILED",

        error_message: JSON.stringify(
          error.response?.data || error.message
        ),

        sync_completed_at: new Date()
      }
    });

  }
}

module.exports = syncLeads;