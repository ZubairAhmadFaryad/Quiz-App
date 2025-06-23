function Random(){

let number = Math.random() * 1000;

   return <h3
     style ={{'background-color': '#776691'}}> Random Number is : {Math.round(number)}
   </h3>
}

export default Random;