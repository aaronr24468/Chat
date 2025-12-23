import "./Login.css"
import eye from '../assets/eye.svg'
import { useEffect } from "react";
import { useNavigate } from "react-router";


export const LoginComponent = () =>{
    const navigate = useNavigate();

    const showPassword = (event) =>{
        const inputPass = document.querySelector('.passwordI');
        inputPass.type === 'password'? inputPass.type = 'text':inputPass.type = 'password';
    }

    const getUser = async(event) =>{
        event.preventDefault();
        const data = event.target;
        const username = data[0].value;
        const password = data[1].value;

        try {
            const response = await fetch('http://localhost:8080/login',{
                method: 'post',
                headers:{
                    "Content-Type":"Application/json"
                },
                body: JSON.stringify({username, password})
            }).then((res) => res.json());
            //console.log(response)
            if(response[0] != "unauthorized" && response[1].connected === 0){
                const user = await fetch('http://localhost:8080/chat/v1/getUser',{
                    method: 'get',
                    headers: {
                        "Content-Type":"Application/json",
                        "Authorization":`bearer ${response[0]}`
                    }
                }).then((data) => data.json());
                console.log(user)
                localStorage.setItem('user', user.username);
                localStorage.setItem('token', response[0])
                localStorage.setItem('imgUser', user.image)

                const value = 1;
                const id = response[1].id;

                //we change the state of the user as connected
                await fetch('http://localhost:8080/chat/v1/setConnected',{
                    method: 'post',
                    headers: {
                        "Content-Type":"Application/json",
                        "Authorization":`bearer ${response[0]}`
                    },
                    body: JSON.stringify({value, id})
                }).then((res) => res.json());

                localStorage.setItem('idUser', id)

                navigate('/chat')
            }else if(response[0] != "unauthorized" && response[1].connected === 1){
                throw new Error("User already connected");
            }else{
                throw new Error("User not found");
            }
        } catch (error) {
            alert(error);
        }
    }

    useEffect(() =>{
        if(localStorage.getItem('user') && localStorage.getItem('token') != undefined){
            navigate('/chat')
        }
    },[])

    return(
        <>
            <div className="mainContainer">
                <div className="loginData">
                    <h1>Login</h1>
                    <form onSubmit={getUser} className="inputF" method="post">
                        <div className="inputContainer">
                            <div className="inputC">
                                <input type="text" />
                            </div>
                            <div className="inputC">
                                <input className="passwordI" type="password" />
                                <img onClick={showPassword} src={eye} alt="" />
                            </div>
                        </div>
                        <button type="submit" className="btnSubmit">Enter</button>
                    </form>
                    <div className="register">
                        <p>Free register</p> <a onClick={(() => navigate('/register'))} >Here</a>
                    </div>
                </div>
                
            </div>
        </>
    )
}