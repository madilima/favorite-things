import bugslife from './assets/bugslife.png'
import butterfly from './assets/butterfly.png'
import corpsebride from './assets/corpsebride.png'
import emperorsgroove from './assets/emperorsgroove.png'
import fightclub from './assets/fightclub.png'
import finaldestination from './assets/finaldestination.png'
import foxhound from './assets/foxhound.png'
import lordrings from './assets/lordrings.png'
import monstersa from './assets/monstersa.png'
import silencelambs from './assets/silencelambs.png'
import sixthsense from './assets/sixthsense.png'
import walle from './assets/walle.png'
import eldenring from './assets/eldenring.png'
import liesofp from './assets/liesofp.png'
import redead from './assets/redead.png'
import lordsofthefallen from './assets/lordsofthefallen.png'
import wildhearts from './assets/wildhearts.png'
import expedition33 from './assets/expedition33.png'
import finalfantasy from './assets/finalfantasy.png'
import needforspeed from './assets/needforspeed.png'
import remnant2 from './assets/remnant2.png'
import diabloimmortal from './assets/diabloimmortal.png'
import './App.css'

function App() {

  return (
    <>
      <section id="movieList">
        <h2>My Favorite Movies</h2>
        <div className="movie">
          <div>
            <img src={lordrings} alt="The Lord of the Rings poster" />
          </div>
          <div>
            <h3>The Lord of the Rings</h3>
            <p>
              The Lord of the Rings is a 2001-2003 epic fantasy film trilogy directed by Peter Jackson and based on the novels by J.R.R. Tolkien. Frodo Baggins, a young hobbit, inherits a ring of terrible power and sets out with a fellowship of eight companions to destroy it in the fires of Mount Doom, the only place it can be unmade, before the dark lord Sauron reclaims it and enslaves Middle-earth.
            </p>
            <button type="button" className="movieBtn" link="https://www.youtube.com/watch?v=V75dMMIW2v4">Trailer</button>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src={fightclub} alt="Fight Club poster" />
          </div>
          <div>
            <h3>Fight Club</h3>
            <p>
              Fight Club is a 1999 American psychological thriller directed by David Fincher and starring Brad Pitt, Edward Norton and Helena Bonham Carter. An insomniac office worker, numbed by consumerism, meets the anarchic soap salesman Tyler Durden and together they start an underground fight club that grows into something far more destructive than either of them planned.
            </p>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src={silencelambs} alt="The Silence of the Lambs poster" />
          </div>
          <div>
            <h3>The Silence of the Lambs</h3>
            <p>
              The Silence of the Lambs is a 1991 American psychological thriller directed by Jonathan Demme and starring Jodie Foster, Anthony Hopkins and Scott Glenn. Clarice Starling, a young FBI trainee, is sent to interview the imprisoned cannibal Dr. Hannibal Lecter in the hope that his insight will help her catch a serial killer called Buffalo Bill, but Lecter trades his help only for pieces of her past.
            </p>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src={sixthsense} alt="The Sixth Sense poster" />
          </div>
          <div>
            <h3>The Sixth Sense</h3>
            <p>
              The Sixth Sense is a 1999 American supernatural thriller directed by M. Night Shyamalan and starring Bruce Willis, Haley Joel Osment and Toni Collette. Child psychologist Malcolm Crowe takes on the case of Cole Sear, a withdrawn boy who confides that he sees and speaks with the dead, and helping him forces Malcolm to confront a truth about his own life.
            </p>
          </div>
        </div>

          <div className="movie">
          <div>
            <img src={finaldestination} alt="Final Destination poster" />
          </div>
          <div>
            <h3>Final Destination</h3>
            <p>
              Final Destination is a 2000 American supernatural horror film directed by James Wong and starring Devon Sawa, Ali Larter and Kerr Smith. After a vivid premonition pushes Alex Browning and a handful of classmates off a doomed flight, the survivors discover that Death does not accept being cheated and begins claiming them one by one, in the exact order they were meant to die.
            </p>
          </div>
        </div>

          <div className="movie">
          <div>
            <img src={butterfly} alt="The Butterfly Effect poster" />
          </div>
          <div>
            <h3>The Butterfly Effect</h3>
            <p>
              The Butterfly Effect is a 2004 American science fiction thriller written and directed by Eric Bress and J. Mackye Gruber, starring Ashton Kutcher and Amy Smart. Evan Treborn discovers he can travel back into the blackouts of his troubled childhood and rewrite what happened there, but every correction he makes reshapes the present in ways he never intended.
            </p>
          </div>
        </div>

      </section>

      <section id="animatedList">
        <h2>My Favorite Animated Movies</h2>
        <div className="movie">
          <div>
            <img src={emperorsgroove} alt="The Emperor's New Groove poster" />
          </div>
          <div>
            <h3>The Emperor's New Groove</h3>
            <p>
              The Emperor's New Groove is a 2000 American animated comedy produced by Walt Disney Pictures. Kuzco, a vain young emperor, is turned into a llama by his scheming advisor Yzma and is left stranded far from his palace, forced to rely on Pacha, the good-hearted peasant whose village he had just ordered demolished, to get his throne and his body back.
            </p>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src={corpsebride} alt="Corpse Bride poster" />
          </div>
          <div>
            <h3>Corpse Bride</h3>
            <p>
              Corpse Bride is a 2005 stop-motion animated musical fantasy directed by Tim Burton and Mike Johnson. Rehearsing his vows alone in a forest, the nervous groom Victor slips a ring onto what turns out to be the finger of a murdered bride, and is pulled down into the Land of the Dead while his living fiancee Victoria waits for him above.
            </p>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src={bugslife} alt="A Bug's Life poster" />
          </div>
          <div>
            <h3>A Bug's Life</h3>
            <p>
              A Bug's Life is a 1998 American computer-animated comedy produced by Pixar Animation Studios. Flik, an inventive misfit ant, sets out to find warriors who can free his colony from Hopper's marauding grasshoppers, and comes back instead with a troupe of out-of-work circus bugs he has mistaken for the real thing.
            </p>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src={foxhound} alt="The Fox and the Hound poster" />
          </div>
          <div>
            <h3>The Fox and the Hound</h3>
            <p>
              The Fox and the Hound is a 1981 American animated drama produced by Walt Disney Pictures. Tod, an orphaned fox raised by a kind widow, and Copper, a hound puppy being trained to hunt, become inseparable friends as cubs, until adulthood and the roles their owners expect of them pull the two apart.
            </p>
          </div>
        </div>

          <div className="movie">
          <div>
            <img src={monstersa} alt="Monsters, Inc. poster" />
          </div>
          <div>
            <h3>Monsters Inc.</h3>
            <p>
              Monsters, Inc. is a 2001 American computer-animated comedy produced by Pixar Animation Studios. In a city powered by the screams of human children, top scarer Sulley and his wisecracking assistant Mike have their careers and their world turned upside down when a little girl named Boo slips through a closet door and follows them home.
            </p>
          </div>
        </div>

          <div className="movie">
          <div>
            <img src={walle} alt="WALL-E poster" />
          </div>
          <div>
            <h3>Wall - E</h3>
            <p>
              WALL-E is a 2008 American computer-animated science fiction film produced by Pixar Animation Studios. Left behind to compact the rubbish of an abandoned Earth, a small and lonely robot falls for EVE, a sleek probe sent to look for signs of life, and follows her across the galaxy to the starliner where the last humans have been drifting for centuries.
            </p>
          </div>
        </div>

      </section>


      <section id="seriesList">
      <h2>My Favorite Series</h2>
        <div className="movie">
          <div>
            <img src={emperorsgroove} alt="The Emperor's New Groove poster" />
          </div>
          <div>
            <h3>The Emperor's New Groove</h3>
            <p>
              The Emperor's New Groove is a 2000 American animated comedy produced by Walt Disney Pictures. Kuzco, a vain young emperor, is turned into a llama by his scheming advisor Yzma and is left stranded far from his palace, forced to rely on Pacha, the good-hearted peasant whose village he had just ordered demolished, to get his throne and his body back.
            </p>
          </div>
        </div>
      </section>


      <section id="gamesList">
      <h2>My Favorite Games</h2>
        <div className="game">
          <div>
            <img src={eldenring} alt="Elden Ring poster" />
          </div>
          <div>
            <h3>Elden Ring</h3>
            <p>
              Elden Ring is a 2022 open-world action role-playing game developed by FromSoftware and published by Bandai Namco Entertainment, directed by Hidetaka Miyazaki with worldbuilding by George R. R. Martin. You play a Tarnished, an exile called back to the Lands Between after the Elden Ring is shattered, hunting the demigod children of Queen Marika who hold its scattered shards and the claim to become Elden Lord.
            </p>
          </div>
        </div>

        <div className="game">
          <div>
            <h3>Lies of P</h3>
            <p>
              Lies of P is a 2023 souls-like action role-playing game developed by Round8 Studio and published by Neowiz. It retells Pinocchio in Krat, a Belle Epoque city where the mechanical puppets built to serve the citizens have turned on them. You play P, a puppet searching the ruined streets for his creator Geppetto, and the lies you choose to tell make him a little more human and steer which ending you reach.
            </p>
          </div>
          <div>
            <img src={liesofp} alt="Lies of P cover art" />
          </div>
        </div>

        <div className="game">
          <div>
            <img src={redead} alt="Red Dead Redemption 2 cover art" />
          </div>
          <div>
            <h3>Red Dead Redemption 2</h3>
            <p>
              Red Dead Redemption 2 is a 2018 open-world western developed and published by Rockstar Games. Set in 1899, as the frontier closes and lawmen hunt down the last outlaw gangs, it follows Arthur Morgan, senior enforcer of the Van der Linde gang, whose loyalty to the man who raised him is tested after a botched robbery in Blackwater sends them running and slowly tears the gang apart.
            </p>
          </div>
        </div>

        <div className="game">
          <div>
            <h3>Lords of the Fallen</h3>
            <p>
              Lords of the Fallen is a 2023 action role-playing game developed by Hexworks and published by CI Games, a reboot of the 2014 original. As a Dark Crusader raised from the dead to stop the demon god Adyr from returning, you carry a lantern that reveals Umbral, the decaying realm of the dead laid over the world of the living, and lets you cross between the two at will.
            </p>
          </div>
          <div>
            <img src={lordsofthefallen} alt="Lords of the Fallen cover art" />
          </div>
        </div>

        <div className="game">
          <div>
            <img src={wildhearts} alt="Wild Hearts cover art" />
          </div>
          <div>
            <h3>Wild Hearts</h3>
            <p>
              Wild Hearts is a 2023 hunting action game developed by Omega Force and published by Electronic Arts. In Azuma, a land inspired by feudal Japan, nature has produced Kemono, enormous beasts fused with the elements. You hunt them using Karakuri, an ancient buildable technology that lets you throw up walls, springs and gliders in the middle of a fight to turn a losing hunt around.
            </p>
          </div>
        </div>

        <div className="game">
          <div>
            <h3>Clair Obscur: Expedition 33</h3>
            <p>
              Clair Obscur: Expedition 33 is a 2025 turn-based role-playing game developed by Sandfall Interactive and published by Kepler Interactive, layering real-time dodges, parries and counters onto its turn-based combat. Once a year the Paintress wakes and paints a number on her monolith, and everyone of that age crumbles to smoke. Expedition 33 is the latest group to set out to kill her, before the next number is theirs.
            </p>
          </div>
          <div>
            <img src={expedition33} alt="Clair Obscur: Expedition 33 cover art" />
          </div>
        </div>

        <div className="game">
          <div>
            <img src={finalfantasy} alt="Final Fantasy VII cover art" />
          </div>
          <div>
            <h3>Final Fantasy VII</h3>
            <p>
              Final Fantasy VII is a 1997 role-playing game developed and published by Square. Cloud Strife, a mercenary and former member of Shinra's elite SOLDIER unit, hires on with the eco-terrorist group AVALANCHE to stop the Shinra Electric Power Company draining the planet's lifeblood as Mako energy, and the job turns into a pursuit of Sephiroth, the man Cloud remembers burning down his hometown.
            </p>
          </div>
        </div>

        <div className="game">
          <div>
            <h3>Need for Speed</h3>
            <p>
              Need for Speed is a racing series published by Electronic Arts and running since 1994, passed between studios including EA Black Box, Criterion Games and Ghost Games. It is best known for its street racing era, pairing heavily customised cars with police pursuits and trading the clean lines of circuit racing for night runs through open city streets, where the real win is escaping with your money intact.
            </p>
          </div>
          <div>
            <img src={needforspeed} alt="Need for Speed cover art" />
          </div>
        </div>

        <div className="game">
          <div>
            <img src={remnant2} alt="Remnant 2 cover art" />
          </div>
          <div>
            <h3>Remnant 2</h3>
            <p>
              Remnant 2 is a 2023 third-person souls-like shooter developed by Gunfire Games and published by Gearbox Publishing. Humanity is still losing ground to the Root, an invading growth that spreads from world to world, and you travel by stone portal to fight it across procedurally assembled realms, so each playthrough deals out different areas, bosses and quests for you and up to two other players.
            </p>
          </div>
        </div>

        <div className="game">
          <div>
            <h3>Diablo Immortal</h3>
            <p>
              Diablo Immortal is a 2022 free-to-play action role-playing game developed by Blizzard Entertainment and NetEase for mobile and PC. Set in the twenty years between Diablo II and Diablo III, it sends one of six classes across Sanctuary to hunt the scattered shards of the corrupted Worldstone before Skarn, Diablo's lieutenant, can gather them and bring his master back.
            </p>
          </div>
          <div>
            <img src={diabloimmortal} alt="Diablo Immortal cover art" />
          </div>
        </div>
      </section>

      <section id="booksList">
      <h2>My Favorite Books</h2>
        <div className="movie">
          <div>
            <img src={emperorsgroove} alt="The Emperor's New Groove poster" />
          </div>
          <div>
            <h3>The Emperor's New Groove</h3>
            <p>
              The Emperor's New Groove is a 2000 American animated comedy produced by Walt Disney Pictures. Kuzco, a vain young emperor, is turned into a llama by his scheming advisor Yzma and is left stranded far from his palace, forced to rely on Pacha, the good-hearted peasant whose village he had just ordered demolished, to get his throne and his body back.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
