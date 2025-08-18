import React from 'react'

export const Student = (props) => {
  return (
    <div className="Student">
     <table>
         <tr>
            <th>Name</th>
            <td>{props.Name}</td>
         </tr>
          <tr>
            <th>Age</th>
            <td>{props.Age}</td>
         </tr>
          <tr>
            <th>Married</th>
            <td>{props.Married? "YES":"NO"}</td>
         </tr>



     </table>



    </div>
  )
}
