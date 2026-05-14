/* 12-05-2026

const express = require("express");

const router = express.Router();

const {
  executeIntent
} = require("../ai/query.service");

const authMiddleware =
require("../auth/auth.middleware");

const {
  askAI
} = require("../ai/ai.service");

// CHAT API

router.post(
  "/",
  authMiddleware,
  async (req, res) => {

    try {

      const {
        question
      } = req.body;

      if (!question) {

        return res.status(400).json({
          success: false,
          message: "Question required"
        });

      }

      // ASK AI

      const aiResponse = await askAI(
  question
);

const data = await executeIntent(
  aiResponse,
  req.user
);

const safeData = JSON.parse(
  JSON.stringify(
    data,
    (_, value) =>
      typeof value === "bigint"
        ? value.toString()
        : value
  )
);

      res.json({
        success: true,
        question,
        ai: aiResponse,
     //   intent,
        data: safeData
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);

module.exports = router;

*/

const express = require("express");

const router = express.Router();



const {
  buildQuery
} = require("../ai/queryBuilder");

const authMiddleware =
require("../auth/auth.middleware");

const {
  askAI
} = require("../ai/ai.service");






// CHAT API

router.post(
  "/",
  authMiddleware,
  async (req, res) => {

    try {

      const {
        question
      } = req.body;

      if (!question) {

        return res.status(400).json({
          success: false,
          message: "Question required"
        });

      }

      // GET PREVIOUS MEMORY

     // const memory =
     //   await getMemory(req.user.id);

      // ASK AI

    //  const aiResponse =
    //    await askAI(
    //      question,
     //     memory
     //   );

     const aiResponse =
  await askAI(question);

      // EXECUTE QUERY


      
     const data =
  await buildQuery(
    aiResponse,
    req.user
  );

  


      const safeData = JSON.parse(
        JSON.stringify(
          data,
          (_, value) =>
            typeof value === "bigint"
              ? value.toString()
              : value
        )
      );

      const formattedResponse =
  `Found ${safeData.length} records`;

      // SAVE MEMORY

    //  await saveMemory(
   //     req.user.id,
   //     question,
   //     aiResponse
    //  );

      // SAFE BIGINT SERIALIZATION

      

      res.json({
        success: true,
        question,
        ai: aiResponse,
        response: formattedResponse,
        data: safeData
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);

module.exports = router;