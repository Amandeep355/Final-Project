import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import hospitalsRouter from "./routes/hospitals";
import patientsRouter from "./routes/patients";
import appointmentsRouter from "./routes/appointments"; 
import bedsRouter from "./routes/beds";
import admissionsRouter from "./routes/admissions";
import opdQueueRouter from "./routes/opdQueue";
import inventoryRouter from "./routes/inventory";
import inventoryTransactionsRouter from "./routes/inventoryTransactions";
import doctorsRouter from "./routes/doctors";
import cityHospitalStatsRouter from "./routes/cityHospitalStats";
import departmentsRouter from "./routes/departments";
import emergencyTransfersRouter from "./routes/emergencyTransfers";
import labEquipmentRouter from "./routes/labEquipment";
import laboratoryTestsRouter from "./routes/laboratoryTests";
import usersRouter from "./routes/users";





dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  console.log(" GET / (health check) called");
  res.send("Smart Hospital API is running");
});

// Hospitals routes
app.use("/api/hospitals", hospitalsRouter);

// Patients routes
app.use("/api/patients", patientsRouter);

// Appointments routes
app.use("/api/appointments", appointmentsRouter);

// Beds routes
app.use("/api/beds", bedsRouter);

// Admissions routes
app.use("/api/admissions", admissionsRouter);

// OPD queue routes
app.use("/api/opd-queue", opdQueueRouter);

// Inventory routes
app.use("/api/inventory", inventoryRouter);

// Inventory Transactions routes
app.use("/api/inventory-transactions", inventoryTransactionsRouter);

// Doctors routes
app.use("/api/doctors", doctorsRouter);

app.use("/api/city-hospital-stats", cityHospitalStatsRouter);
app.use("/api/departments", departmentsRouter);
app.use("/api/emergency-transfers", emergencyTransfersRouter);
app.use("/api/lab-equipment", labEquipmentRouter);
app.use("/api/laboratory-tests", laboratoryTestsRouter);
app.use("/api/users", usersRouter);


// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
