import React,{useEffect,useState} from 'react'
import mail from './assets/mail.png'
import map from './assets/map.png'
import website from './assets/website.png'

const App = () => {
    const [collection,setCollection]=useState([]);

    useEffect(()=>{
      
      async function fetch_api(){
        try{
            const response= await fetch('https://jsonplaceholder.typicode.com/users')
            const data= await response.json();
            setCollection(data);
        }
        catch(error){
          console.error(error)
        }
      }

      fetch_api();
    },[])

  return (
   
    <div className='container'>
      <div className='employees_title'>
        <p>Employees</p>
      </div>

    <div className='full_container'>
   
      {collection.map((item)=>{
        return(
          <div className='single_container' key={item.id}>
            <div className='personal_container'>

              <div className='profile_pic_container'>
                 <button className='profile_pic'></button>
              </div>

               <div>
                <p className='name'>{item.name}</p>
               <p className='user_name'>{item.username}</p>
               </div>

            </div>
               <div className='other_content'>
                <div>
                  <p className='description'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, 
sed do eiusmod tempor incididunt</p>
                </div>
                <div>
                   <img src={mail} alt="" />
                   <p>{item.email}</p>
                </div>
                <div>
                   <img src={map} alt="" />
                   <p>{item.address.city}</p>
                </div>
                <div>
                   <img src={website} alt="" />
                   <p>{item.website}</p>
                </div>
                  
               
               </div>
               
          </div>
          
        )
      })
      }
     
    </div>
    </div>
  )
}

export default App;
