import "./AboutMe.css";

export function AboutMe(){

    return(
        <article className="AboutMe__article">
            <div className="AboutMe__article--left">
                <img className="AboutMe__article--left--img"  src="./src/img/ik.jpeg" alt="Foto van mij" />
            </div>
            <div className="AboutMe__article--right">
                <h1>About Me</h1>
                <p className="AboutMe__article--p">
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam sed iure reprehenderit. Nam minima fuga rerum ex ducimus quasi quo, adipisci eveniet optio ut fugit neque quaerat, dolorem ipsam vitae!
                    ,
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Porro, impedit aut? Voluptate aliquam eligendi dicta odit! Reiciendis, praesentium. Soluta totam eos neque recusandae! Incidunt recusandae est non doloremque praesentium quidem.            
                </p>   
                    </div>
        </article>
    )
}