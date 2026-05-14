/*

const prisma = require("../config/db");

// SAVE CHAT MEMORY

async function saveMemory(
  userId,
  question,
  aiResponse
) {

  try {

    const memoryText = JSON.stringify({

      question,
      response: aiResponse

    });

    await prisma.ai_context_memory.create({

      data: {

        users: {
          connect: {
            id: userId
          }
        },

        summarized_context:
          memoryText
      }
    });

  } catch (error) {

    console.error(
      "Save memory error:"
    );

    console.error(error.message);

  }

}

// GET LAST 25 MEMORIES

async function getMemory(userId) {

  try {

    const memories =
      await prisma.ai_context_memory.findMany({

        where: {

          users: {
            id: userId
          }

        },

        orderBy: {
          created_at: "desc"
        },

        take: 25
      });

    // FORMAT MEMORY

    return memories.map((item) => {

      try {

        return JSON.parse(
          item.summarized_context
        );

      } catch {

        return {
          raw:
            item.summarized_context
        };

      }

    });

  } catch (error) {

    console.error(
      "Get memory error:"
    );

    console.error(error.message);

    return [];

  }

}

module.exports = {
  saveMemory,
  getMemory
};

*/

const prisma = require("../config/db");

// SAVE CHAT MEMORY

async function saveMemory(
  userId,
  question,
  aiResponse
) {

  try {

    const memoryText = JSON.stringify({

      question,
      response: aiResponse

    });

    await prisma.ai_context_memory.create({

      data: {

        users: {
          connect: {
            id: userId
          }
        },

        summarized_context:
          memoryText
      }
    });

  } catch (error) {

    console.error(
      "Save memory error:"
    );

    console.error(error.message);

  }

}

// GET LAST 25 MEMORIES

async function getMemory(userId) {

  try {

    const memories =
      await prisma.ai_context_memory.findMany({

        where: {

          users: {
            id: userId
          }

        },

        orderBy: {
          created_at: "desc"
        },

        take: 25
      });

    // FORMAT MEMORY

    return memories.map((item) => {

      try {

        return JSON.parse(
          item.summarized_context
        );

      } catch {

        return {
          raw:
            item.summarized_context
        };

      }

    });

  } catch (error) {

    console.error(
      "Get memory error:"
    );

    console.error(error.message);

    return [];

  }

}

module.exports = {
  saveMemory,
  getMemory
};