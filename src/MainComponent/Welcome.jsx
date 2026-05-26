import React from 'react';
import "../style/Welcome.css";
import { Link } from 'react-router-dom';

 const Welcome = () => {
  return (
    <div className='welcome'>
        <section>
            <h1>welcome to the quiz app</h1>
            <Link to="quiz">
            <button>start quize</button>
            </Link>
        </section>

    </div>
  )
}
export default Welcome;
