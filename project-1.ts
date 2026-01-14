interface Student{
    name:string,
    marks:number,
}

function getresult(student:Student):string{
    if(student.marks>=35){
        return `${student.name} has passed the exam.`
    }else{
        return `${student.name} has failed the exam.`
    }
}

let s1:Student={
    name:"Sudhir",
    marks:80
}

let s2:Student={
    name:"Ramesh",
    marks:25
}

let s3:Student={
    name:"Mahesh",
    marks:35
}
console.log(getresult(s1));
console.log(getresult(s2));
console.log(getresult(s3));