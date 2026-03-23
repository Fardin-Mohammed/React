import { useState } from 'react';
import styles from './cookieclicker.module.css';
import cookieImg from './img/cookie.png';

export function CookieClicker() {

    const [score, setScore] = useState(0);
    const [grandmas, setGrandmas] = useState(0);
    const grandmaCost = Math.ceil(20 * Math.pow(1.15, grandmas));

    const cookiesPerClick = 1 + (grandmas * 0.5);

    function klik() {
        setScore(score + cookiesPerClick);
    }

    function buyGrandma() {
        if (score >= grandmaCost) {
            setScore(score - grandmaCost);
            setGrandmas(grandmas + 1);
        } else {
            alert("Niet genoeg cookies!");
        }
    }

    return (
        <section className={styles.cookieClicker}>
            <div className={styles.header}>
                {}
                <h1>{score.toFixed(2)} Cookies</h1>
                <p>Klikwaarde: {cookiesPerClick.toFixed(2)}</p>
            </div>

            <div className={styles.cookieContainer}>
                <button className={styles.cookieButton} onClick={klik}>
                    <img onClick={klik} src={cookieImg} alt="Grote Koekje" className={styles.cookieImg} />
                </button>
            </div>

            <div className={styles.shop}>
                <h3>Winkel</h3>
                <div className={styles.upgradeItem}>
                    <p>Oma's: <strong>{grandmas}</strong></p>
                    <button 
                        className={styles.buyButton}
                        onClick={buyGrandma}
                        disabled={score < grandmaCost}
                    >
                        Koop Oma ({grandmaCost} cookies)
                    </button>
                </div>
            </div>
        </section>
    );
}