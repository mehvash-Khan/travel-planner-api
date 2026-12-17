"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert("trips", [
      {
        destination: "Cairo",
        country: "Egypt",
        start_date: "2026-11-02",
        end_date: "2026-11-09",
        budget: 6500,
        status: "completed",
        created_at: now,
        updated_at: now,
      },
      {
        destination: "Muscat",
        country: "Oman",
        start_date: "2026-12-26",
        end_date: "2026-12-29",
        budget: 2500,
        status: "booked",
        created_at: now,
        updated_at: now,
      },
      {
        destination: "Tbilisi",
        country: "Georgia",
        start_date: "2027-03-14",
        end_date: "2027-03-20",
        budget: 5000,
        status: "booked",
        created_at: now,
        updated_at: now,
      },
      {
        destination: "Istanbul",
        country: "Turkey",
        start_date: "2027-05-08",
        end_date: "2027-05-15",
        budget: 7000,
        status: "planning",
        created_at: now,
        updated_at: now,
      },
      {
        destination: "Tokyo",
        country: "Japan",
        start_date: "2027-10-01",
        end_date: "2027-10-12",
        budget: 15000,
        status: "planning",
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  },
};
