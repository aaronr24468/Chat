import './register.css';
import { useNavigate } from 'react-router';

export const RegisterUser = ({}) =>{
    const navigate = useNavigate();

    const getDataUser = async(event) =>{
        event.preventDefault();
        const data = {
            name: event.target[0].value,
            lastname: event.target[1].value,
            day: event.target[2].value,
            month: event.target[3].value,
            year: event.target[4].value,
            username: event.target[5].value,
            password: event.target[6].value
        }
        console.log(data)
        const response = await fetch('http://localhost:8080/register',{
            method: 'post',
            headers:{
                'Content-Type':'Application/json',
            },
            body: JSON.stringify(data)
        }).then((res) =>res.json())
        console.log(response)
        response === "S"? (navigate('/login')):(alert('Something went wrong'));
    }

    return(
        <>
           <div className="mainContainer">
                <div className="data">
                    <form className='submitData' onSubmit={getDataUser} method="post">
                        <div className="nameLastname">
                            <input type="text" placeholder='Name'/>
                            <input type="text" placeholder='Lastname'/>
                        </div>
                        <div className="birth">
                            <input type="text" list='day' placeholder='Day' className='day'/>
                            <datalist id='day'>
                                <option value='1'/>
                                <option value='2'/>
                                <option value='3'/>
                                <option value='4'/>
                                <option value='5'/>
                                <option value='6'/>
                                <option value='7'/>
                                <option value='8'/>
                                <option value='9'/>
                                <option value='10'/>
                                <option value='11'/>
                                <option value='12'/>
                                <option value='13'/>
                                <option value='14'/>
                                <option value='15'/>
                                <option value='16'/>
                                <option value='17'/>
                                <option value='18'/>
                                <option value='19'/>
                                <option value='20'/>
                                <option value='21'/>
                                <option value='22'/>
                                <option value='23'/>
                                <option value='24'/>
                                <option value='25'/>
                                <option value='26'/>
                                <option value='27'/>
                                <option value='28'/>
                                <option value='29'/>
                                <option value='30'/>
                                <option value='31'/>
                            </datalist>
                            <input type="text" placeholder='month' list='month' className='month'/>
                            <datalist id='month'>
                                <option value="01"/>
                                <option value="02"/>
                                <option value="03"/>
                                <option value="04"/>
                                <option value="05"/>
                                <option value="06"/>
                                <option value="07"/>
                                <option value="08"/>
                                <option value="09"/>
                                <option value="10"/>
                                <option value="11"/>
                                <option value="12"/>
                            </datalist>
                            <input type="text" placeholder='year' className='year'/>
                        </div>
                        <div className="userPass">
                            <input type="text" placeholder='Username'/>
                            <input type="text" placeholder='Password'/>
                        </div>
                        <button type='submit' className='submit'>Register</button>
                    </form>
                </div>
           </div>
        </>
    )
}