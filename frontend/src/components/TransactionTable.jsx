import "../pages/Pages.css";


function TransactionTable(){


const transactions=[


{
date:"28 June",
description:"UPI Payment",
amount:"- ₹2000"
},


{
date:"27 June",
description:"Salary Credit",
amount:"+ ₹50000"
},


{
date:"26 June",
description:"Amazon Payment",
amount:"- ₹3500"
}


];



return (

<div className="transaction-box">


<h2>
Recent Transactions
</h2>


<table>


<thead>

<tr>

<th>
Date
</th>

<th>
Description
</th>

<th>
Amount
</th>


</tr>

</thead>



<tbody>


{

transactions.map((item,index)=>(


<tr key={index}>


<td>
{item.date}
</td>


<td>
{item.description}
</td>


<td>
{item.amount}
</td>


</tr>


))


}


</tbody>


</table>


</div>

)

}


export default TransactionTable;