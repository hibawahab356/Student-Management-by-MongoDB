import { Router } from "express";

import { dosraBanda, hmaraBanda } from "../middlewares/studentMiddlewares.js"

import {addStudents,getStudents,updateStudents,deleteStudents} from '../controllers/studentController.js'

const router = Router()

router.get("/", dosraBanda,hmaraBanda,getStudents)
router.post("/", dosraBanda,hmaraBanda,addStudents)
router.put("/", dosraBanda,hmaraBanda,updateStudents)
router.delete("/", dosraBanda,hmaraBanda,deleteStudents)


export default router