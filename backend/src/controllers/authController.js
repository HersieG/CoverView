import { Prisma } from "@prisma/client";
import { prisma } from "../config/db.js";
export const syncUser = async (req, res) => {
  try {
    console.log("Syncing user with data:");
    const { id, phone, dateOfBirth, address, city, state, zipCode } = req.body;

    if (
      !id ||
      !phone ||
      !dateOfBirth ||
      !address ||
      !city ||
      !state ||
      !zipCode
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id },
    });

    if (existingUser) {
      return res
        .status(200)
        .json({ message: "User already synced", user: existingUser });
    }

    const userData = {
      id,
      phone,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      address,
      city,
      state,
      zipCode,
    };

    const user = await prisma.user.create({
      data: userData,
    });

    res.status(201).json({ message: "User synced successfully", user });
  } catch (error) {
    console.error("Error syncing user:", error);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return res
        .status(400)
        .json({ message: "Database error", details: error.message });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("Error fetching user:", error);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return res
        .status(400)
        .json({ message: "Database error", details: error.message });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};
