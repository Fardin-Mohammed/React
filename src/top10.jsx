import styles from './top10.module.css';
import { Top10Item, top10 } from './top10_items'; 

export function Top10() {
    return(
        <section className={styles.top10}>
            <h1>Top 10 Droom Auto's</h1>
            <ol className={styles.auto__list}>
                <Top10Item title={top10[0].title} brand={top10[0].brand} number="1"/>
                <Top10Item title={top10[1].title} brand={top10[1].brand} number="2"/>
                <Top10Item title={top10[2].title} brand={top10[2].brand} number="3"/>
                <Top10Item title={top10[3].title} brand={top10[3].brand} number="4"/>
                <Top10Item title={top10[4].title} brand={top10[4].brand} number="5"/>
                <Top10Item title={top10[5].title} brand={top10[5].brand} number="6"/>
                <Top10Item title={top10[6].title} brand={top10[6].brand} number="7"/>
                <Top10Item title={top10[7].title} brand={top10[7].brand} number="8"/>
                <Top10Item title={top10[8].title} brand={top10[8].brand} number="9"/>
                <Top10Item title={top10[9].title} brand={top10[9].brand} number="10"/>
            </ol>
        </section>
    )
}