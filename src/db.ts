import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  "travel_planner",
  "postgres",
  "postgres",
  {
    host: "127.0.0.1",
    dialect: "postgres", // or 'mysql' | 'mariadb' | 'sqlite' | 'mssql'
  },
);
