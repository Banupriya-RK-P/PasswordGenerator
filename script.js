var password_holder =document.getElementById("password_holder")
var range_selector = document.getElementById("range_selector")
var generate_button = document.getElementById("generate_button")
var main_container = document.getElementById("main_container")
var copy_button = document.getElementById("copy_button")




generate_button.addEventListener("click",function()

{
    var status = document.getElementById("status")
    var characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890£%&*@"
    var password = ""
    var length=range_selector.value
    for(let i=0;i<length;i++){
    password+= characters[Math.floor(Math.random()*characters.length)]
    
    }
    password_holder.value=password
    var password_check = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[^A-Za-z0-9])(?=.*\d).{6,20}$/
  
    if(password_check.test(password_holder.value)){
        
        status.style.color="green"
        status.innerHTML="strong Password"
    }
    else{
        status.style.color="red"
        status.innerHTML="Weak Password" 
    }
   generate_button.disabled=true
   
 
     
})

copy_button.addEventListener("click",function(){
  
    if(password_holder.value !==""){
        navigator.clipboard.writeText(password_holder.value)
        var status = document.getElementById("status")
        status.innerHTML="Copied"
        status.style.color="blue"
        password_holder.value=""
        generate_button.disabled=false
        setTimeout(function(){
            status.innerHTML=""
        },1500)
        
       

        
       
    }
})