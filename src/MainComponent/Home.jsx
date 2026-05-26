import React,{useContext} from 'react';
import "../style/Home.css";
import {Outlet} from 'react-router-dom';
import { Link } from 'react-router-dom';
import { MyContext } from '../Context';

const Home = () => {
  const [data] = useContext(MyContext);   // cleaner destructuring
  const user = data?.user || null;        // safe access (optional)

  return (
    <div className="home">
      <nav>
        <div className="logo">QUIZ APP</div>

        <div className="nav-buttons">
          {!user ? (
            <>
              <Link to="/login">
                <button>Login</button>
              </Link>

              <Link to="/signup">
                <button>Signup</button>
              </Link>
            </>
          ) : (
            <span className="welcome">Welcome, {user}</span>
          )}
        </div>
      </nav>

      {/* Render child routes */}
      <Outlet />
    </div>
  );
};

export default Home;
