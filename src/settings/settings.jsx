import { useEffect, useState } from 'react';
import './settings.css';



export const ProfileSettings = ({}) =>{
    const[image, setImage] = useState(null)

    const getPhoto = async(event) =>{
        console.log(event.target.files[0])
        const formData = new FormData();
        formData.append('image', event.target.files[0])

        const response = await fetch('http://localhost:8080/chat/v1/setImage',{
            method: 'post',
            headers:{
                "Authorization": `bearer ${localStorage.getItem('token')}`
            },
            body:formData
        }).then((res) =>res.json())
        console.log(response)
        window.location.reload();
    }

    const getInfoUser = async() =>{
        const url = await fetch('http://localhost:8080/chat/v1/getUserPhoto',{
            method:'get',
            headers:{
                "Content-Type":"Application/json",
                "Authorization": `bearer ${localStorage.getItem('token')}`
            }
        }).then((res) =>res.json())
        setImage(url)
        
    }

    useEffect(() =>{
        getInfoUser()
        localStorage.getItem('user') && localStorage.getItem('token') != undefined ? '' : navigate('/chat')
    },[])

    return(
        <>
            <div className="mainContainerP">
                <div className='profilePhoto'>
                    <div className="containerPhoto">
                        <label className='selectPhoto' htmlFor="upload">
                           <img src={image} alt="" />
                        </label>
                        <input className='inputP' id='upload' type="file" onChange={getPhoto}/>
                    </div>
                </div>
            </div>
        </>
    )
}