import './App.css'
import './AboutMee'
import { AboutMe } from './assets/Aboutme';
import { Time } from './Time';
import { CookieClicker} from './cookieclicker';
import { Cats } from './Cats';
import { Top10 } from './top10';
import { Pokemon } from './Pokemon';


function App(){
  return (
    <main>

      <h1 className='h1'>Mijn React Page</h1>
      <Time/>
      <section className="empty_space"></section>
      <AboutMe/>
      <section className="empty_space"></section>
      <Top10/>
      <section className="empty_space"></section>
      <CookieClicker/>
      <section className="empty_space"></section>
      <Cats/>
      <section className="empty_space"></section>
      <Pokemon/>
      <section className="empty_space"></section>
    </main>
  )
}

export default App
