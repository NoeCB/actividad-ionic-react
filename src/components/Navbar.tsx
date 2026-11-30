import { IonHeader } from '@ionic/react';
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <IonHeader>
      <nav className="navbar navbar-expand navbar-dark bg-primary shadow-sm px-3">
        <div className="container">
          <NavLink className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/clients">
            <span>AppClients</span>
          </NavLink>

          <ul className="navbar-nav ms-auto flex-row gap-2">
            <li className="nav-item">
              <NavLink
                to="/clients"
                className={({ isActive }) =>
                  `nav-link px-3 rounded ${isActive ? 'active fw-semibold bg-white bg-opacity-25' : ''}`
                }
              >
                Ver clientes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/new-client"
                className={({ isActive }) =>
                  `nav-link px-3 rounded ${isActive ? 'active fw-semibold bg-white bg-opacity-25' : ''}`
                }
              >
                Añadir clientes
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link px-3 rounded ${isActive ? 'active fw-semibold bg-white bg-opacity-25' : ''}`
                }
              >
                About
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </IonHeader>
  );
};

export default Navbar;
