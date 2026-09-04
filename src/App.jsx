import { useState } from 'react'
import heroImg from './assets/hero.png'
import lordrings from './assets/lordrings.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  return (
    <>
      <section id="movieList">
        <h2>My Favorite Movies</h2>
        <div className="movie">
          <div>
            <img src="../src/assets/lordrings.png" alt="Hero" />
          </div>
          <div>
            <h3>The Lord of the Rings</h3>
            <p>
              The Lord of the Rings is a 2001-2003 epic fantasy film trilogy directed by Peter Jackson and based on the novel by J.R.R. Tolkiin. The films follow the journey of Frodo Baggins, a hobbit who inherits a powerful ring and must destroy it to save Middle-earth from the dark lord Sauron.
            </p>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src="../src/assets/fightclub.png" alt="Hero" />
          </div>
          <div>
            <h3>Fight Club</h3>
            <p>
              Fight Club is a 1999 American psychological thriller film directed by David Fincher and starring Brad Pitt, Edward Norton, and Helena Bonham Carter. The film follows the story of an unnamed narrator who becomes involved with a violent underground fighting club.
            </p>
          </div>
        </div>
         
         <div className="movie">
          <div>
            <img src="../src/assets/silencelambs.png" alt="Hero" />
          </div>
          <div>
            <h3>The Silence of the Lambs</h3>
            <p>
              The Silence of the Lambs is a 1991 American psychological thriller film directed by Jonathan Demme and starring Jodie Foster, Anthony Hopkins, and Scott Glenn. The film follows the story of Clarice Starling, a young FBI trainee who is tasked with interviewing the imprisoned cannibal Hannibal Lecter to gain insight into a series of murders.
            </p>
          </div>
        </div>
         
         <div className="movie">
          <div>
            <img src="../src/assets/sixthSense.png" alt="Hero" />
          </div>
          <div>
            <h3>The Sixth Sense</h3>
            <p>
              The Sixth Sense is a 1999 American psychological thriller film directed by M. Night Shyamalan and starring Bruce Willis, Haley Joel Osment, and Toni Collette. The film follows the story of a young boy who can see and communicate with the dead.
            </p>
          </div>
        </div>
         
          <div className="movie">
          <div>
            <img src="../src/assets/finaldestination.png" alt="Hero" />
          </div>
          <div>
            <h3>Final Destination</h3>
            <p>
              Final Destination is a 2000 American supernatural thriller film directed by James Wong and starring Nick Stahl, Jennifer Lien, and Matthew Settle. The film follows the story of a group of high school students who survive a bus crash that kills everyone else on the bus.
            </p>
          </div>
        </div>
          
          <div className="movie">
          <div>
            <img src="../src/assets/butterfly.png" alt="Hero" />
          </div>
          <div>
            <h3>The Butterfly Effect</h3>
            <p>
              The Butterfly Effect is a 2004 American science fiction thriller film directed by the Vincenzo Natali and starring Ashton Kutcher, Amy Smart, and Mark Rendall. The film follows the story of a young man who discovers that his actions in the past have a significant impact on the present.
            </p>
          </div>
        </div>
        
      </section>

      <section id="animatedList">
        <h2>My Favorite Animated Movies</h2>
        <div className="movie">
          <div>
            <img src="../src/assets/emperorsgroove.png" alt="Hero" />
          </div>
          <div>
            <h3>The Emperor's New Groove</h3>
            <p>
              The Emperor's New Groove is a 2000 American animated musical comedy film produced by Walt Disney Pictures. The film follows the story of a young prince who is transformed into a donkey and must navigate the challenges of his new life.
            </p>
          </div>
        </div>

         <div className="movie">
          <div>
            <img src="../src/assets/corpsebride.png" alt="Hero" />
          </div>
          <div>
            <h3>Corpse Bride</h3>
            <p>
              Corpse Bride is a 2005 American stop-motion animated musical fantasy film produced by Tim Burton and Mike Johnson. The film follows the story of a young man who accidentally marries a corpse and must navigate the challenges of his new life.
            </p>
          </div>
        </div>
         
         <div className="movie">
          <div>
            <img src="../src/assets/bugslife.png" alt="Hero" />
          </div>
          <div>
            <h3>A Bug's Life</h3>
            <p>
              A Bug's Life is a 1998 American computer-animated comedy film produced by Pixar Animation Studios. The film follows the story of a young ant who must save his colony from a group of grasshoppers.
            </p>
          </div>
        </div>
         
         <div className="movie">
          <div>
            <img src="../src/assets/foxhound.png" alt="Hero" />
          </div>
          <div>
            <h3>The Fox and the Hound</h3>
            <p>
              The Fox and the Hound is a 1981 American animated adventure film produced by Walt Disney Pictures. The film follows the story of a young fox and a young hound who become friends despite their natural instincts.
            </p>
          </div>
        </div>
         
          <div className="movie">
          <div>
            <img src="../src/assets/monstersa.png" alt="Hero" />
          </div>
          <div>
            <h3>Monsters Inc.</h3>
            <p>
              Monsters Inc. is a 2001 American computer-animated comedy film produced by Pixar Animation Studios. The film follows the story of a young monster who must navigate the challenges of his new life.
            </p>
          </div>
        </div>
          
          <div className="movie">
          <div>
            <img src="../src/assets/walle.png" alt="Hero" />
          </div>
          <div>
            <h3>Wall - E</h3>
            <p>
              Wall - E is a 2008 American computer-animated science fiction film produced by Pixar Animation Studios. The film follows the story of a young robot who must navigate the challenges of his new life.
            </p>
          </div>
        </div>

      </section>


      <section id="seriesList">
      </section>


      <section id="gamesList">
      </section>

      <section id="booksList">
      </section>
    </>
  )
}

export default App
