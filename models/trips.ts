import { DataTypes } from "sequelize";
import { sequelize } from "../src/db";

export const Trip = sequelize.define(
  "Trip",
  {
    id: {
      defaultValue: DataTypes.UUIDV4,
      type: DataTypes.UUID,
      primaryKey: true,
    },
    destination: { type: DataTypes.STRING, allowNull: false },
    country: { type: DataTypes.STRING, allowNull: false },
    start_date: { type: DataTypes.DATEONLY, allowNull: false },
    end_date: { type: DataTypes.DATEONLY, allowNull: false },
    budget: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: { type: DataTypes.STRING, allowNull: false },
  },
  {
    tableName: "trips",
    underscored: true,
  },
);
