import express from "express";
import cors from "cors";
import clientesRoutes from "./routes/clientes.routes.js";
import servicesRoutes from "./routes/services.routes.js";
import customerServicesRoutes from "./routes/customerServices.routes.js";
import squadsRoutes from "./routes/squads.routes.js";
import customerSquadsRoutes from "./routes/customerSquads.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/clientes", clientesRoutes);
app.use("/services", servicesRoutes);
app.use("/customer-services", customerServicesRoutes);
app.use("/squads", squadsRoutes);
app.use("/customer-squads", customerSquadsRoutes);

export default app;
