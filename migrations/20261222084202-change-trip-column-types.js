"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query(
      `ALTER TABLE trips ALTER COLUMN start_date TYPE DATE USING start_date::date, 
      ALTER COLUMN end_date TYPE DATE USING end_date::date, 
      ALTER COLUMN budget TYPE NUMERIC(10,2) USING budget::numeric(10,2)`,
    );
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
  },
};
