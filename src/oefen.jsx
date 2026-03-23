import aapImage from './img/aap.avif';
import styles from './aap.module.css';

export function Oefenen() {
    const click = 1;

return(
    <section>
        <img src={aapImage} alt="aap" className={styles.aapImage}/>
    </section>
);
    
}