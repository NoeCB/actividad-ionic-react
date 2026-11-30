import { IonContent, IonPage } from '@ionic/react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/Navbar';
import { ClientsService } from '../services/ClientsService';

const NewClientPage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Por favor, completa todos los campos del formulario.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await ClientsService.create({ name, email, phone });
      setSuccessMessage(`Cliente "${created.name}" añadido correctamente (ID #${created.id}).`);
      setName('');
      setEmail('');
      setPhone('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo insertar el cliente.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <IonPage>
      <Navbar />
      <IonContent fullscreen className="bg-light">
        <div className="container py-4">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              <div className="mb-4">
                <h1 className="h3 mb-1 fw-bold text-dark">Añadir nuevo cliente</h1>
                <p className="text-muted mb-0">
                  Completa el formulario para insertar un nuevo registro en la tabla <code>clients</code> de Supabase.
                </p>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {successMessage && (
                <div
                  className="alert alert-success d-flex justify-content-between align-items-center flex-wrap gap-2"
                  role="alert"
                >
                  <span>{successMessage}</span>
                  <button type="button" className="btn btn-sm btn-success" onClick={() => navigate('/clients')}>
                    Ver clientes
                  </button>
                </div>
              )}

              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <form onSubmit={(e) => void handleSubmit(e)}>
                    <div className="mb-3">
                      <label htmlFor="clientName" className="form-label fw-semibold">
                        Nombre
                      </label>
                      <input
                        id="clientName"
                        type="text"
                        className="form-control"
                        placeholder="Ej. Laura García"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="clientEmail" className="form-label fw-semibold">
                        Correo electrónico
                      </label>
                      <input
                        id="clientEmail"
                        type="email"
                        className="form-control"
                        placeholder="Ej. laura@ejemplo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label htmlFor="clientPhone" className="form-label fw-semibold">
                        Teléfono
                      </label>
                      <input
                        id="clientPhone"
                        type="tel"
                        className="form-control"
                        placeholder="Ej. 600333444"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        maxLength={20}
                        required
                      />
                    </div>

                    <div className="d-flex justify-content-end gap-2">
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => navigate('/clients')}
                        disabled={submitting}
                      >
                        Cancelar
                      </button>
                      <button type="submit" className="btn btn-primary" disabled={submitting}>
                        {submitting ? 'Guardando...' : 'Guardar cliente'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default NewClientPage;
