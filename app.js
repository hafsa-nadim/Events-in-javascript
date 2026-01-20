// document.addEventListener('copy' , (e)=>{
// e.preventDefault();
// swal.fire({
//     title: 'No No plz do not copy my text' ,
//     text:  'chori karna galat bat' ,
//     icon: 'warning'
// })
// })
// document.getElementById('para').addEventListener('mousemove' , ()=>{
//     swal.fire({
//         title: 'You just mouseover the para', 
//         icon: 'info'
//     })
// })

let image = document.getElementById('image');
image.addEventListener('mouseover' , ()=>{
    image.src = 'girl pic.jpg';
})
image.addEventListener('mouseout' , ()=>{
    image.src = 'dananeer.jpg';
})