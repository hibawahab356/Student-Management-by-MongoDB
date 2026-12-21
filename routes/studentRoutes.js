
const names = ["A","B","C"]


app.get('/', middleMan,(req, res) => {
 res.status(200).json({
    success:true,
    message:"ok",
    names
 })
})


app.post('/users',middleMan, (req, res) => {
  names.push(req.body.name)
 res.status(201).json({
    success:true,
    message:"name added successfully",
names:names
 })
})


app.put('/users/:indexNo', (req, res) => {
  names[req.params.indexNo]=req.body.name
 res.status(200).json({
    success:true,
    message:"name updated successfully",
     names:names
 })
})

app.delete('/users/:indexNo', (req, res) => {
  names.splice(req.params.indexNo,1)
 res.status(200).json({
    success:true,
    message:"name deleted successfully",
     names:names
 })
})