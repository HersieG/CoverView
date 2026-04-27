import { prisma } from "../config/db.js";

export const getAllPolicies = async (req, res) => {
  try {
    const policies = await prisma.policy.findMany({
      where: {
        userId: req.userId, 
      },
    });

    res.status(200).json({ policies });
  } catch (error) {
    console.error("Error fetching policies:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getPolicyById = async (req, res) => {
  try {
    const { id } = req.params;
    const policy = await prisma.policy.findUnique({
      where: { id },
    });

    if (!policy) {
      return res.status(404).json({ message: "Policy not found" });
    }

    res.status(200).json({ policy });
  } catch (error) {
    console.error("Error fetching policy:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createPolicy = async (req, res) => {
  try {
    const {
      userId,
      provider,
      policyNumber,
      coverageType,
      premiumAmount,
      startDate,
      endDate,
      premiumFrequency,
    } = req.body;

    if (
      !userId ||
      !provider ||
      !policyNumber ||
      !coverageType ||
      !premiumAmount ||
      !startDate ||
      !endDate ||
      !premiumFrequency
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const firstPaymentDate = new Date(startDate);
    if (premiumFrequency === "MONTHLY") {
      firstPaymentDate.setMonth(firstPaymentDate.getMonth() + 1);
    } else if (premiumFrequency === "QUARTERLY") {
      firstPaymentDate.setMonth(firstPaymentDate.getMonth() + 3);
    } else if (premiumFrequency === "ANNUALLY") {
      firstPaymentDate.setFullYear(firstPaymentDate.getFullYear() + 1);
    }

    const policy = await prisma.$transaction(async (tx) => {
      // step 1 — create the policy
      const newPolicy = await tx.policy.create({
        data: {
          userId,
          provider,
          policyNumber,
          coverageType,
          premiumAmount,
          startDate: new Date(startDate),
          endDate: new Date(endDate),
          premiumFrequency,
        },
      });

      // step 2 — create payment using the new policy's id
      await tx.premiumPayment.create({
        data: {
          policyId: newPolicy.id,
          amount: premiumAmount,
          status: "PENDING",
          paymentDate: firstPaymentDate,
        },
      });

      return newPolicy;
    });

    res.status(201).json({ message: "Policy created successfully", policy });
  } catch (error) {
    console.error("Error creating policy:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
