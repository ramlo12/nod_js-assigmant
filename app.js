console.log("start");
 const userdate=  fetchdate();
 console.log(userdate);

console.log("end");
function fetchdate(id){
    setTimeout(()=>{
    console.log("app is running...");
    return({id:id,name:"ali"});
},2000);
}
