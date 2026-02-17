import exress from "express"
import authRoutes from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import analyzeDiseaseRoutes from "./routes/analyzeDisease.route.js"
import hospitalRoutes from "./routes/hospitalLocation.route.js"

const app = exress()


app.use(exress.json())
app.use(cookieParser())


app.use("/auth",
    authRoutes)

app.use("/analyz",
    analyzeDiseaseRoutes)

app.use("/hospital",
    hospitalRoutes)

export default app