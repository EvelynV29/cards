import React from 'react'
import Card from './Card' 
import imagen1 from '../imagenes/c.png'
import imagen2 from '../imagenes/java.jpg'
import imagen3 from '../imagenes/python.jpg'

const cards= [

 {
  id:1,
  title : 'Lenguaje C',
  Image: imagen1,
  Instructor : "Dr.Joel Ayala",
  price: '$900 mxm ' ,
  url: 'https://www.google.com/' 

},
 {
  id:2,
  title : 'Java desde Cero' ,
  Image: imagen2,
  Instructor : "M.Angela Rios Luna",
  price: '$950 mxm ' ,
  url: 'https://www.google.com/' 

},
 {
  id:3,
  title : 'Python for datascience' ,
  Image: imagen3,
  Instructor : "Jalili Rodriguez",
  price: '$1000.00 mxm ' ,
  url: 'https://www.google.com/' 

}]

export default function Cards() {
  console.log(cards)
  return (
    <div className='container d-flex justify-content-center align-items-center h-100 ' > 

     <div className='row'> 
 
{
  cards.map(C => (
    <div className='col-md-4' key={cards.id}>
<Card 
 key = {C.id}
 id = {C.id}
 title = {C.title}
 image = {C.Image}
 instructor = {C.Instructor}
 price = {C.price}
 />
  </div>
  ))
}
 </div>
</div>

)
  
}
