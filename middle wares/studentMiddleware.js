// middlewares

app.use((req,res,next)=>{
console.log(req.url);
next()
})

function middleMan(req,res,next){
console.log("middleMan function is running");
next()
}