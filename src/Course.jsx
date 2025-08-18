import { useEffect, useState } from "react";

//const course1 ="NAICL";
function Course(props){
    //let purchased =false;
     
    const [purchased,setPurchased] = useState(false);
    const [discount , setdiscount] = useState(props.price);

    useEffect(()=>{
        console.log("Use Effect Called");
    });



    function BuyCourse(amt){
        console.log(props.name ,"purchased",discount,"% discount are applied before");
        setPurchased(true);
        setdiscount(discount-amt);
        console.log(purchased);
    }



    return(
       props.name &&  <div className="card">
            <img src={props.image} alt="" />
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <p>{props.rating}</p>
            <button onClick={()=>{BuyCourse(20);}}>Discount</button>
            <p>{purchased }</p>
        </div>
        
    );
}
export default Course