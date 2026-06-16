const express=require("express")
const fs=require("fs")
const app=express()
app.use(express.json())

function getData(){
    const data=fs.readFileSync('./students.json',"utf8")
    return JSON.parse(data)
}
function postData(students){
    fs.writeFileSync('./students.json',JSON.stringify(students))
}

app.get('/students',(req,res)=>{
    res.json(getData())
})
app.post('/students',(req,res)=>{
    const students=getData();
     const newstudent={
        "id": students.length>0?students[students.length-1].id+1:1,
        ...req.body
    }
    students.push(newstudent)
    postData(students)
    res.json(newstudent)
})
app.put('/students/:id',(req,res)=>{
     const id=req.params.id
     const students=getData()
    const index=students.findIndex(s=>s.id==id)
    students[index]={...students[index],...req.body}
    postData(students)
    res.json(students[index])
})
app.delete('/students/:id',(req,res)=>{
    const id=req.params.id
    let students=getData()
    students=students.filter(s=>s.id!=id)
    postData(students)
    res.json(getData())
})
app.listen(5000,()=>{

})