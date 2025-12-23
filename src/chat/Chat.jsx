import './Chat.css';
import logout from '../assets/logout.svg'
import settings from '../assets/settings.svg'
import { useNavigate } from 'react-router';
import { useCallback, useEffect, useState } from 'react';


export const ChatComponent = () => {
    const [usersD, setUsers] = useState([])
    const [recipient, setRecipient] = useState('null')
    const [image, setImage] = useState(null)
    const navigate = useNavigate();
    let userR;



    const socket = new WebSocket('ws://localhost:8181/');
    const name = localStorage.getItem('user');
    const imageUser = localStorage.getItem('imgUser');
    


    socket.addEventListener('open', (event) => {
        socket.send(JSON.stringify({ "type": 'join', name , imageUser}))
    })



    const sendMessage = async (event) => {
        try {
            event.preventDefault();
            const item = event.target;
            const msg = item[0].value;
            const receive = document.querySelector('.nameDestination').innerText;
            console.log(receive)
            if (receive != undefined) {
                socket.send(JSON.stringify({ "type": "msg", "name": name, "msg": msg, "recieve": receive }))
                item[0].value = "";
                const response = await fetch('http://localhost:8080/chat/v1/saveMessage', {
                    method: 'post',
                    headers: {
                        'Content-Type': 'Application/json',
                        'Authorization': `bearer ${localStorage.getItem('token')}`,
                    },
                    body: JSON.stringify({ name, receive, msg })
                }).then((res) => res.json());
                console.log(response)
            }
        } catch (error) {
            alert("Something went wrong")
        }
    }


    socket.addEventListener('message', (msg) => {
        const data = JSON.parse(msg.data)
        
        //console.log(data)
        switch (data.type) {
            case 'join':
                document.querySelector('.listContainer').innerHTML = ' ';
                //filtro los usuarios para que no aparesca el de nosotros
                const filterData = data.names.filter((element) => {
                    return (element != name)
                })

                filterData.forEach((element, index) => {
                    //const user2 = document.innerHTML = `<div  className="recipient" userName="${element}" ><img src=""/>${element}</div>`
                    const user = document.createElement('div');
                    const img = document.innerHTML = `<img src="${data.imageUsers[element]}"/>`
                    
                    user.classList.add('recipient')
                    user.setAttribute('userName', element)
                    user.onclick = async function (event) {
                        const nameUser = event.target;
                        document.querySelector('.nameDestination').innerText = nameUser.getAttribute('username')
                        document.querySelector('.msgReceive').innerHTML = '';

                        const receive = document.querySelector('.nameDestination').innerText;
                        //console.log(receive)
                        const chat = await fetch('http://localhost:8080/chat/v1/getMessages', {
                            method: 'post',
                            headers: {
                                'Content-Type': 'Application/json',
                                "Authorization": `bearer ${localStorage.getItem('token')}`
                            },
                            body: JSON.stringify({ name, receive })
                        }).then((res) => res.json());

                        chat.forEach((element) => {
                            const arrData = element.split('&')
                            const replaceData = arrData[0].replace(/[~]/g, " ");
                            arrData[0] = replaceData;
                            //console.log(arrData)
                            if (arrData[1] === name) {
                                const user = document.innerHTML = `<div class="msg"> <span class="user">${arrData[1]}: ${arrData[0]}</span> </div>`
                                document.querySelector('.msgReceive').innerHTML += user
                            } else {
                                const user = document.innerHTML = `<div class="msgR"> <span class="recieve">${arrData[1]}: ${arrData[0]}</span> </div>`
                                document.querySelector('.msgReceive').innerHTML += user
                            }
                            //console.log(arrData)
                            document.querySelector('.msgReceive').scrollBy({top: 100000})
                        })
                    }
                    user.innerText = element
                    document.querySelector('.listContainer').appendChild(user)
                    user.innerHTML += img
                    //document.querySelector('.listContainer').innerHTML = user2
                })
                break;

            case 'msg':
                
                if (data.name === name) {
                    const user = document.innerHTML = `<div class="msg"> <span class="user">${data.name}: ${data.msg}</span> </div>`
                    document.querySelector('.msgReceive').innerHTML += user
                } else if(data.name === document.querySelector('.nameDestination').innerText){
                    const user = document.innerHTML = `<div class="msgR"> <span class="recieve">${data.name}: ${data.msg}</span> </div>`
                    document.querySelector('.msgReceive').innerHTML += user
                }


                document.querySelector('.msgReceive').scrollBy({ top: 500, behavior: 'smooth' })
                // const message = document.createElement("div");
                // message.classList.add("msg")
                // message.innerText = `${data.name}: ${data.msg}`;
                // document.querySelector('.msgReceive').appendChild(message)
                break;
        }
    })


    const logOut = async () => {
        const id = localStorage.getItem('idUser');
        const value = 0;

        //here we change the state of the user as no connected
        await fetch('http://localhost:8080/chat/v1/setConnected', {
            method: 'post',
            headers: {
                "Content-Type": "Application/json",
                "Authorization": `bearer ${localStorage.getItem('token')}`
            },
            body: JSON.stringify({ value, id })
        }).then((res) => res.json());


        socket.send(JSON.stringify({ "type": "logout", "name": name }))


        localStorage.removeItem('user');
        localStorage.removeItem('token');
        localStorage.removeItem('idUser')
        navigate('/login')
    }

    const getInfoUser = async () => {
        const url = await fetch('http://localhost:8080/chat/v1/getUserPhoto', {
            method: 'get',
            headers: {
                "Content-Type": "Application/json",
                "Authorization": `bearer ${localStorage.getItem('token')}`
            }
        }).then((res) => res.json())
        setImage(url)
    }

    useEffect(() => {
        getInfoUser();
        localStorage.getItem('user') && localStorage.getItem('token') != undefined ? '' : navigate('/login')
    }, [])



    return (
        <>
            <div className="chatMain">
                <div className="mainContainer">

                    <div className="options ">
                        <div className="infoUser leftOpt">
                            <img className='userImage' src={image} alt="" />
                        </div>

                        <div className="logOut leftOpt">
                            <button onClick={(() => navigate('/settings'))} className='configuration btnLogOut'><img src={settings} alt="" /></button>
                            <button onClick={logOut} className='btnLogOut'><img src={logout} alt="" /></button>
                        </div>
                    </div>

                    <div className="friendList ">
                        <div className="listContainer">

                        </div>
                    </div>
                    <div className="chat ">

                        <div className='destination'>Destination: <p className='nameDestination'></p></div>

                        <div className="msgReceive">


                        </div>

                        <div className="inputText">
                            <form className="containerInput" onSubmit={sendMessage}>
                                <label htmlFor="">{name}</label>
                                <input type="text" placeholder='Write' />
                                <button className='btnSend' type='submit'>send</button>
                            </form>
                        </div>
                        
                    </div>
                </div>
            </div>
        </>
    )
}