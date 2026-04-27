import { prisma } from "../src/config/db.js";

async function main() {
  console.log("Seeding database...");

  // ─── Clean existing data ───────────────────────────────────────────────
  await prisma.notification.deleteMany();
  await prisma.premiumPayment.deleteMany();
  await prisma.beneficiary.deleteMany();
  await prisma.coverage.deleteMany();
  await prisma.policy.deleteMany();
  await prisma.user.deleteMany();

  // ─── Create User ──────────────────────────────────────────────────────
  const user = await prisma.user.create({
    data: {
      id: "user_123",
      phone: "704-555-1234",
      dateOfBirth: new Date("1990-06-15"),
      address: "123 Main Street",
      city: "Charlotte",
      state: "NC",
      zipCode: "28201",
    },
  });

  console.log("Created user:", user.id);

  // ─── Create Policies ──────────────────────────────────────────────────

  // Policy 1 — Life Insurance
  const lifePolicy = await prisma.policy.create({
    data: {
      userId: user.id,
      policyNumber: "LF-2847361",
      policyStatus: "ACTIVE",
      provider: "MetLife",
      coverageType: "LIFE",
      premiumAmount: 120.00,
      premiumFrequency: "MONTHLY",
      startDate: new Date("2022-01-01"),
      endDate: new Date("2032-01-01"),
      notes: "Primary life insurance policy. Agent: John Smith 704-555-9876",
    },
  });

  // Policy 2 — Dental Insurance
  const dentalPolicy = await prisma.policy.create({
    data: {
      userId: user.id,
      policyNumber: "DN-1928374",
      policyStatus: "ACTIVE",
      provider: "Delta Dental",
      coverageType: "DENTAL",
      premiumAmount: 35.00,
      premiumFrequency: "MONTHLY",
      startDate: new Date("2023-03-01"),
      endDate: new Date("2024-03-01"),
      notes: "Covers two cleanings per year",
    },
  });

  // Policy 3 — Auto Insurance
  const autoPolicy = await prisma.policy.create({
    data: {
      userId: user.id,
      policyNumber: "AU-9023847",
      policyStatus: "ACTIVE",
      provider: "Geico",
      coverageType: "AUTO",
      premiumAmount: 95.50,
      premiumFrequency: "MONTHLY",
      startDate: new Date("2023-06-01"),
      endDate: new Date("2024-06-01"),
      notes: "2020 Toyota Camry. Comprehensive and collision included.",
    },
  });

  // Policy 4 — Health Insurance (Lapsed)
  const healthPolicy = await prisma.policy.create({
    data: {
      userId: user.id,
      policyNumber: "HL-3847291",
      policyStatus: "LAPSED",
      provider: "Blue Cross Blue Shield",
      coverageType: "HEALTH",
      premiumAmount: 280.00,
      premiumFrequency: "MONTHLY",
      startDate: new Date("2021-01-01"),
      endDate: new Date("2023-01-01"),
      notes: "Lapsed due to missed payments. Consider renewing.",
    },
  });

  console.log("Created policies:", lifePolicy.policyNumber, dentalPolicy.policyNumber, autoPolicy.policyNumber, healthPolicy.policyNumber);

  // ─── Create Coverages ─────────────────────────────────────────────────

  await prisma.coverage.createMany({
    data: [
      // Life policy coverages
      {
        policyId: lifePolicy.id,
        name: "Death Benefit",
        description: "Lump sum paid to beneficiaries upon death",
        coverageAmount: 500000.00,
      },
      {
        policyId: lifePolicy.id,
        name: "Accidental Death",
        description: "Additional benefit for accidental death",
        coverageAmount: 250000.00,
      },
      // Dental policy coverages
      {
        policyId: dentalPolicy.id,
        name: "Preventive Care",
        description: "Covers cleanings, x-rays, and exams",
        coverageAmount: 1000.00,
      },
      {
        policyId: dentalPolicy.id,
        name: "Basic Restorative",
        description: "Covers fillings and extractions",
        coverageAmount: 1500.00,
      },
      // Auto policy coverages
      {
        policyId: autoPolicy.id,
        name: "Collision",
        description: "Covers damage from collisions",
        coverageAmount: 25000.00,
      },
      {
        policyId: autoPolicy.id,
        name: "Comprehensive",
        description: "Covers theft, weather, and non-collision damage",
        coverageAmount: 25000.00,
      },
      {
        policyId: autoPolicy.id,
        name: "Liability",
        description: "Covers damage to others in an at-fault accident",
        coverageAmount: 50000.00,
      },
    ],
  });

  console.log("Created coverages");

  // ─── Create Beneficiaries ─────────────────────────────────────────────

  await prisma.beneficiary.createMany({
    data: [
      {
        policyId: lifePolicy.id,
        name: "Sarah Gonzalez",
        relationship: "Spouse",
        percentage: 70.00,
      },
      {
        policyId: lifePolicy.id,
        name: "Carlos Gonzalez",
        relationship: "Child",
        percentage: 30.00,
      },
    ],
  });

  console.log("Created beneficiaries");

  // ─── Create Premium Payments ──────────────────────────────────────────

  await prisma.premiumPayment.createMany({
    data: [
      // Life policy payments
      {
        policyId: lifePolicy.id,
        amount: 120.00,
        status: "SUCCESS",
        paymentMethod: "BANK_TRANSFER",
        paymentDate: new Date("2024-01-01"),
      },
      {
        policyId: lifePolicy.id,
        amount: 120.00,
        status: "SUCCESS",
        paymentMethod: "BANK_TRANSFER",
        paymentDate: new Date("2024-02-01"),
      },
      {
        policyId: lifePolicy.id,
        amount: 120.00,
        status: "SUCCESS",
        paymentMethod: "BANK_TRANSFER",
        paymentDate: new Date("2024-03-01"),
      },
      {
        policyId: lifePolicy.id,
        amount: 120.00,
        status: "PENDING",
        paymentDate: new Date("2024-04-01"),
      },
      // Dental policy payments
      {
        policyId: dentalPolicy.id,
        amount: 35.00,
        status: "SUCCESS",
        paymentMethod: "CREDIT_CARD",
        paymentDate: new Date("2024-01-01"),
      },
      {
        policyId: dentalPolicy.id,
        amount: 35.00,
        status: "SUCCESS",
        paymentMethod: "CREDIT_CARD",
        paymentDate: new Date("2024-02-01"),
      },
      {
        policyId: dentalPolicy.id,
        amount: 35.00,
        status: "PENDING",
        paymentDate: new Date("2024-03-01"),
      },
      // Auto policy payments
      {
        policyId: autoPolicy.id,
        amount: 95.50,
        status: "SUCCESS",
        paymentMethod: "DEBIT_CARD",
        paymentDate: new Date("2024-01-01"),
      },
      {
        policyId: autoPolicy.id,
        amount: 95.50,
        status: "FAILED",
        paymentDate: new Date("2024-02-01"),
      },
      {
        policyId: autoPolicy.id,
        amount: 95.50,
        status: "PENDING",
        paymentDate: new Date("2024-03-01"),
      },
    ],
  });

  console.log("Created premium payments");

  // ─── Create Notifications ─────────────────────────────────────────────

  await prisma.notification.createMany({
    data: [
      {
        userId: user.id,
        policyId: lifePolicy.id,
        type: "PAYMENT_DUE",
        message: "Your MetLife life insurance premium of $120.00 is due on April 1st.",
        isRead: false,
      },
      {
        userId: user.id,
        policyId: dentalPolicy.id,
        type: "RENEWAL_REMINDER",
        message: "Your Delta Dental policy expires on March 1st. Consider renewing soon.",
        isRead: false,
      },
      {
        userId: user.id,
        policyId: autoPolicy.id,
        type: "PAYMENT_FAILED",
        message: "Your Geico auto insurance payment of $95.50 failed in February. Please update your payment method.",
        isRead: false,
      },
      {
        userId: user.id,
        policyId: healthPolicy.id,
        type: "POLICY_LAPSED",
        message: "Your Blue Cross Blue Shield health policy has lapsed. Contact your provider to reinstate.",
        isRead: true,
      },
      {
        userId: user.id,
        policyId: autoPolicy.id,
        type: "RENEWAL_REMINDER",
        message: "Your Geico auto insurance policy renews on June 1st.",
        isRead: true,
      },
    ],
  });

  console.log("Created notifications");
  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });