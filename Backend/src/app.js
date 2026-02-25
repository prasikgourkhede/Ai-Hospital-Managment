import exress from "express"
import authRoutes from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import analyzeDiseaseRoutes from "./routes/analyzeDisease.route.js"
import hospitalRoutes from "./routes/hospitalLocation.route.js"
import cors from "cors"
const app = exress()


app.use(exress.json())
app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))


app.use("/auth",
    authRoutes)

app.use("/analyz",
    analyzeDiseaseRoutes)

app.use("/hospital",
    hospitalRoutes)

export default app