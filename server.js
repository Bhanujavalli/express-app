const express=require("express")
const app=express()
app.use(express.json())
let students=[{"id":1,"name":"bhanu","age":20,"grade":"s"}];
app.get('/students',(req,res)=>
{
    res.send(students)
})
app.get('/students/:id',(req,res)=>{
    const id=req.params.id;
    const student=students.find(s=>s.id==id)
    if(!student){
        res.status(404).json({"message":"student not found"})
    }
    res.json(student)
})
app.post('/students',(req,res)=>{
    const newstudent={
        "id": students.length>0?students[students.length-1].id+1:1,
        ...req.body
    }
    students.push(newstudent)
    res.json(newstudent)
})
app.put('/students/:id',(req,res)=>{
    const id=req.params.id
    const index=students.findIndex(s=>s.id==id)
    students[index]={...students[index],...req.body}
    res.json(students[index])
})
app.delete('/students/:id',(req,res)=>{
    const id=req.params.id
    students=students.filter(s=>s.id!=id)
    res.json(students)
})
app.listen(4000,()=>{
    console.log("server started");
})
