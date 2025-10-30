 function Myform() {
  
        let name = document.Myform.name.value;
        let password = document.Myform.password.value;
        if (name == "null" || name == "") {
          alert("plese Fill up the name");
          return false;
        }
        else if(password.length < 6){

          alert("plese Enter password length must be 6 ");
          return false;
        }
        console.log("I am here");
        
        return true;
      }
     //  Myform()