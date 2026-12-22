import Student from "../schema/student.js"


const getStudents = async (req, res) => {
    try {

        const students = await Student.find()
        console.log(students)

        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            users: students

        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}


const addStudents = async (req, res) => {


    try {

        const { studentName, studentCourse, studentAge } = req.body

        const student = await Student.create({
            name: studentName,
            course: studentCourse,

            age: studentAge
        })
        console.log(student)
        res.status(201).json({
            success: true,
            message: "User created successfully",
         
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}



const updateStudents = async (req, res) => {

    try {


        const updatedStu = await Student.updateOne({
            age: 25,
            name:"Alina",
            course:"UI/Ux"
        })

        console.log(updatedStu)

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            updatedStu
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}


const deleteStudents =  async(req, res) => {

    try {
      const deletedData=    await Student.deleteMany({
        course: "AI"
      })
      console.log(deletedData)
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        
        })
    }
    catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: "Internal server error",
        })
    }
}


export {addStudents,getStudents,updateStudents,deleteStudents}