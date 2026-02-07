import express from "express"
import { createLead } from "../controllers/leadController.js"



const route = express.Router()



route.post("/create-lead",createLead)


export default route