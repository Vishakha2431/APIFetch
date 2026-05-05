let btn=document.getElementById("btn")
let output=document.getElementById("output")
btn.addEventListener("click",fetchAPIs)

const PromiseAPI1=()=>{
    return new Promise((res,rej)=>{
setTimeout(()=>{
fetch("https://dummyjson.com/posts").then((res)=>{
     return res.json()
}).then((data)=>{
    output.innerText=""
    output.innerText=JSON.stringify(data)
    res(data)

}).catch((err)=>{
    rej(err)
})

},1000)
    })
}
const PromiseAPI2=()=>{
    return new Promise((res,rej)=>{
setTimeout(()=>{
fetch("https://dummyjson.com/products").then((res)=>res.json()).then((data)=>{
     output.innerText=""
    output.innerText=JSON.stringify(data)
    res(data) 
}).catch((e)=>{
    rej(e)
})
},2000)
    })
}
const PromiseAPI3=()=>{
    return new Promise((res,rej)=>{
setTimeout(()=>{
fetch("https://dummyjson.com/todos").then((res)=>res.json()).then((data)=>{
      output.innerText=""
    output.innerText=JSON.stringify(data)
    res(data) 
}).catch((e)=>{
    rej(e)
})
},3000)
    })
}


function fetchAPIs() {
    return PromiseAPI1()
        .then((data1) => {
            if (data1) {
                return PromiseAPI2();
            }
        })
        .then((data2) => {
            if (data2) {
                return PromiseAPI3();
            }
        })
        .then((data3) => {
            console.log("All done");
        })
        .catch((err) => {
            console.log("Error:", err);
        });
}