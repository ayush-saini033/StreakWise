import type { NextApiRequest, NextApiResponse } from "next";

type Handler = (req: NextApiRequest, res: NextApiResponse) => Promise<void>;

const TryCatch = (handler: Handler) => {
  return async (req: NextApiRequest, res: NextApiResponse) => {
    try {
      await handler(req, res);
    } catch (error) {
      console.error("API Error:", error);
      if (error instanceof Error) {
        res.status(500).json({
          success: false,
          message: error.message || "Internal Server Error",
        });
      } else {
        res.status(500).json({
          success: false,
          message: "An unknown error occurred",
        });
      }
    }
  };
};

export default TryCatch;
