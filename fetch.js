let demo=document.getElementById('demo');


fetch('http://localhost:3000/products')
.then(res=>res.json())
.then(data=>{
   // console.log(data)
   data.forEach(item => {
    demo.innerHTML+=`
      <div class="card col-sm-6 col-md-3 col-lg-2 shadow-sm m-1 rounded-3">
    <img src="image/${item.image} "class="card-img-top mt-3" alt="">
    <div class="card-body text-center">
        <p>${item.name}</p>
        <p class="text-primary fs-4">${item.price}$</p>
    </div>
   </div>
    `;
   });
})