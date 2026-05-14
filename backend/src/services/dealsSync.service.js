


const prisma = require("../config/db");
const bitrixClient = require("../bitrix/bitrix.service");

const TENANT_ID = "7f34d23f-ffcf-40e1-acf3-19556390c653";

async function syncDeals() {

  try {

    console.log("Starting incremental deals sync...");

    // STEP 1: GET LAST SYNC

    const lastSync = await prisma.sync_logs.findFirst({
      where: {
        tenant_id: TENANT_ID,
        module_name: "deals",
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

    console.log("Fetching deals updated after:");

    console.log(lastSyncTime);

    let start = 0;
    let hasMore = true;
    let totalFetched = 0;

    while (hasMore) {

      const response = await bitrixClient.get(
        "crm.deal.list.json",
        {
          params: {

            start: start,

            filter: {
              ">=DATE_MODIFY": lastSyncTime.toISOString()
            }
          }
        }
      );

      const deals = response.data.result;

      console.log(`Fetched batch: ${deals.length}`);

      totalFetched += deals.length;

      // PROCESS DEALS

      for (const deal of deals) {

        await prisma.deals.upsert({

          where: {
            bitrix_deal_id: Number(deal.ID)
          },

          update: {

            title: deal.TITLE,

            status: deal.STAGE_ID,

            amount: deal.OPPORTUNITY
              ? parseFloat(deal.OPPORTUNITY)
              : null,

            bitrix_updated_at: deal.DATE_MODIFY
              ? new Date(deal.DATE_MODIFY)
              : null,

            raw_data: deal,

            updated_at: new Date()
          },

          create: {

            tenant_id: TENANT_ID,

            bitrix_deal_id: Number(deal.ID),

            title: deal.TITLE,

            stage: deal.STAGE_ID,

            status: deal.STAGE_ID,

            amount: deal.OPPORTUNITY
              ? parseFloat(deal.OPPORTUNITY)
              : null,

            currency: deal.CURRENCY_ID,

            assigned_user_id: deal.ASSIGNED_BY_ID
              ? Number(deal.ASSIGNED_BY_ID)
              : null,

            opened: deal.OPENED === "Y",

            bitrix_created_at: deal.DATE_CREATE
              ? new Date(deal.DATE_CREATE)
              : null,

            bitrix_updated_at: deal.DATE_MODIFY
              ? new Date(deal.DATE_MODIFY)
              : null,

            raw_data: deal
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

        module_name: "deals",

        records_fetched: totalFetched,

        records_updated: totalFetched,

        sync_started_at: lastSyncTime,

        sync_completed_at: new Date(),

        sync_status: "SUCCESS"
      }
    });

    console.log("Incremental deals sync completed");

    console.log(`Total fetched: ${totalFetched}`);

  } catch (error) {

    console.error("Deals sync error:");

    console.error(error.response?.data || error.message);

    await prisma.sync_logs.create({

      data: {

        tenant_id: TENANT_ID,

        module_name: "deals",

        sync_status: "FAILED",

        error_message: JSON.stringify(
          error.response?.data || error.message
        ),

        sync_completed_at: new Date()
      }
    });

  }
}

module.exports = syncDeals;