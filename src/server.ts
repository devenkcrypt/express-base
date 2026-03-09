import express from "express"
import cors from "cors"
import morgan from "morgan"

const app = express()

app.use(cors())
app.use(express.json())
app.use(morgan("dev"))

app.get("/health", (_, res) => {
  res.json({
    status: "ok",
    service: "express-base",
  })
})

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})