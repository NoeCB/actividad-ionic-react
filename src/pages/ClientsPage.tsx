import { IonContent, IonPage, useIonViewWillEnter } from '@ionic/react';
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';
import type { Client } from '../interfaces/Client';
import { ClientsService } from '../services/ClientsService';

const ClientsPage: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadClients = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ClientsService.getAll();
      setClients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudieron cargar los clientes.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    ClientsService.getAll()
      .then((data) => {
        if (active) {
          setClients(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'No se pudieron cargar los clientes.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useIonViewWillEnter(() => {
    void loadClients();
  });

  return (
    <IonPage>
      <Navbar />
      <IonContent fullscreen className="bg-light">
        <div className="container py-4">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
            <div>
              <h1 className="h3 mb-1 fw-bold text-dark">Listado de clientes</h1>
              <p className="text-muted mb-0">
                Datos obtenidos en tiempo real desde la tabla <code>clients</code> en Supabase.
              </p>
            </div>
            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={() => void loadClients()}
                disabled={loading}
              >
                {loading ? 'Actualizando...' : 'Actualizar'}
              </button>
              <Link to="/new-client" className="btn btn-primary">
                + Añadir cliente
              </Link>
            </div>
          </div>

          {error && (
            <div className="alert alert-warning d-flex align-items-center" role="alert">
              <div>
                <strong>Atención:</strong> {error}
              </div>
            </div>
          )}

          <div className="card shadow-sm border-0">
            <div className="card-body p-0">
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                  </div>
                  <p className="mt-3 text-muted mb-0">Cargando clientes desde Supabase...</p>
                </div>
              ) : clients.length === 0 ? (
                <div className="text-center py-5 px-3">
                  <p className="text-muted mb-3">No hay clientes registrados todavía.</p>
                  <Link to="/new-client" className="btn btn-primary">
                    Registrar primer cliente
                  </Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-striped table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th scope="col" className="ps-4">
                          ID
                        </th>
                        <th scope="col">Nombre</th>
                        <th scope="col">Correo electrónico</th>
                        <th scope="col" className="pe-4">
                          Teléfono
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {clients.map((client) => (
                        <tr key={client.id ?? `${client.email}-${client.name}`}>
                          <td className="ps-4 fw-semibold text-secondary">#{client.id}</td>
                          <td className="fw-medium">{client.name}</td>
                          <td>
                            <a href={`mailto:${client.email}`} className="text-decoration-none">
                              {client.email}
                            </a>
                          </td>
                          <td className="pe-4">{client.phone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ClientsPage;
