import './Time.css'

export function Time(){
    let date = new Date();
    return(
        <h1>{date.getHours()}:{date.getMinutes()}</h1>
    )
    
}