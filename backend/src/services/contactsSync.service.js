const prisma = require("../config/db");
const bitrixClient = require("../bitrix/bitrix.service");

const TENANT_ID = "7f34d23f-ffcf-40e1-acf3-19556390c653";

async function syncContacts() {

  try {

    console.log("Starting incremental contacts sync...");

    // GET LAST SYNC

    const lastSync = await prisma.sync_logs.findFirst({
      where: {
        tenant_id: TENANT_ID,
        module_name: "contacts",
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

    console.log("Fetching contacts updated after:");

    console.log(lastSyncTime);

    let start = 0;
    let hasMore = true;
    let totalFetched = 0;

    while (hasMore) {

      const response = await bitrixClient.get(
        "crm.contact.list.json",
        {
          params: {

            start: start,

            filter: {
              ">=DATE_MODIFY": lastSyncTime.toISOString()
            }
          }
        }
      );

      const contacts = response.data.result;

      console.log(`Fetched batch: ${contacts.length}`);

      totalFetched += contacts.length;

      // PROCESS CONTACTS

      for (const contact of contacts) {

        // EXTRACT EMAIL

        let email = null;

        if (
          contact.EMAIL &&
          Array.isArray(contact.EMAIL) &&
          contact.EMAIL.length > 0
        ) {
          email = contact.EMAIL[0].VALUE;
        }

        // EXTRACT PHONE

        let phone = null;

        if (
          contact.PHONE &&
          Array.isArray(contact.PHONE) &&
          contact.PHONE.length > 0
        ) {
          phone = contact.PHONE[0].VALUE;
        }

        await prisma.contacts.upsert({

          where: {
            bitrix_contact_id: Number(contact.ID)
          },

          update: {

            first_name: contact.NAME || null,

            last_name: contact.LAST_NAME || null,

            email: email,

            phone: phone,

            company_name: contact.COMPANY_TITLE || null,

            assigned_user_id: contact.ASSIGNED_BY_ID
              ? Number(contact.ASSIGNED_BY_ID)
              : null,

            bitrix_updated_at: contact.DATE_MODIFY
              ? new Date(contact.DATE_MODIFY)
              : null,

            raw_data: contact,

            updated_at: new Date()
          },

          create: {

            tenant_id: TENANT_ID,

            bitrix_contact_id: Number(contact.ID),

            first_name: contact.NAME || null,

            last_name: contact.LAST_NAME || null,

            email: email,

            phone: phone,

            company_name: contact.COMPANY_TITLE || null,

            assigned_user_id: contact.ASSIGNED_BY_ID
              ? Number(contact.ASSIGNED_BY_ID)
              : null,

            bitrix_created_at: contact.DATE_CREATE
              ? new Date(contact.DATE_CREATE)
              : null,

            bitrix_updated_at: contact.DATE_MODIFY
              ? new Date(contact.DATE_MODIFY)
              : null,

            raw_data: contact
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

        module_name: "contacts",

        records_fetched: totalFetched,

        records_updated: totalFetched,

        sync_started_at: lastSyncTime,

        sync_completed_at: new Date(),

        sync_status: "SUCCESS"
      }
    });

    console.log("Incremental contacts sync completed");

    console.log(`Total fetched: ${totalFetched}`);

  } catch (error) {

    console.error("Contacts sync error:");

    console.error(error.response?.data || error.message);

    await prisma.sync_logs.create({

      data: {

        tenant_id: TENANT_ID,

        module_name: "contacts",

        sync_status: "FAILED",

        error_message: JSON.stringify(
          error.response?.data || error.message
        ),

        sync_completed_at: new Date()
      }
    });

  }
}

module.exports = syncContacts;