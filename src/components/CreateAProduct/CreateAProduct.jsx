import axios from 'axios';
import React from 'react';
import Swal from 'sweetalert2';
import UseAuth from '../../Hooks/UseAuth';
 
import UseAxiosSecure from '../../Hooks/UseAxiosSecure';

const CreateAProduct = () => {
const {user}=UseAuth();
// const axiosInstance=UseAxios();
const axiosSecure=UseAxiosSecure();

  const handleCreateAProduct=(e)=>{
    e.preventDefault(); 

    const title=e.target.title.value;
    const image=e.target.image.value;
    const min_price=e.target.min_price.value;
    const max_price=e.target.max_price.value;

    console.log(title,image,max_price,min_price);

    const newProduct={title,image,min_price,max_price,email:user.email,seller_name:user.displayName};

    // axios.post('http://localhost:3000/products',newProduct)
    // .then(data=>{
    //   console.log(data.data);
    //   if(data.data.insertedId){
    //      Swal.fire({
    //                             position: "top-end",
    //                             icon: "success",
    //                             title: "Your bid has been placed.",
    //                             showConfirmButton: false,
    //                             timer: 1500
    //                         });
    //   }
    // })

    axiosSecure.post('/products',newProduct)
    .then(data=>{
      console.log(data.data)
    })
  }
  return (
    <div className='w-1/5 mx-auto'>
      <form onSubmit={handleCreateAProduct}>
        <fieldset className="fieldset">
          <label className="label">Name</label>
          <input type="text" name='title' className="input"
              />
          {/* image */}
          <label className="label">Image URL</label>
          <input type="text" className="input" name='image'   />
          {/* min price */}
          <label className="label">Min Price</label>
          <input type="text" name='min_price' className="input"
            placeholder='Minimum price'
          />
          {/* max price */}
          <label className="label">Max Price</label>
          <input type="text" name='max_price' className="input"
            placeholder='Maximum price'
          />
          <button className="btn btn-neutral mt-4">Add A Product</button>
        </fieldset>
      </form>
    </div>
  );
};

export default CreateAProduct;