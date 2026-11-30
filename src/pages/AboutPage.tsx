import { IonContent, IonPage } from '@ionic/react';
import React from 'react';

import Navbar from '../components/Navbar';

const AboutPage: React.FC = () => {
  return (
    <IonPage>
      <Navbar />
      <IonContent fullscreen className="bg-light">
        <div className="container py-4">
          <div className="row g-4">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body p-4">
                  <span className="badge bg-primary mb-2">Desarrollo de Interfaces · DAM</span>
                  <h1 className="h3 fw-bold text-dark mb-3">Sobre AppClients</h1>
                  <p className="text-secondary mb-3">
                    <strong>AppClients</strong> es una aplicación web multiplataforma desarrollada con{' '}
                    <strong>Ionic React</strong>, <strong>TypeScript</strong> y <strong>Bootstrap 5</strong>, conectada
                    a una base de datos PostgreSQL gestionada en <strong>Supabase</strong> y desplegada en{' '}
                    <strong>Vercel</strong>.
                  </p>
                  <p className="text-secondary mb-0">
                    El proyecto sigue una arquitectura modular separada por responsabilidades (<code>config</code>,{' '}
                    <code>interfaces</code>, <code>services</code>, <code>components</code> y <code>pages</code>) que
                    permite consultar y registrar clientes de forma segura mediante variables de entorno gestionadas con
                    Vite.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body p-4">
                  <h2 className="h5 fw-bold text-dark mb-3">Arquitectura del proyecto (Imagen WebP)</h2>
                  <img
                    src="/images/appclients-architecture.webp"
                    alt="Arquitectura moderna de Ionic React con Supabase y Vercel"
                    className="img-fluid rounded border w-100"
                    loading="lazy"
                  />
                  <p className="text-muted small mt-2 mb-0">
                    Imagen optimizada en formato <code>.webp</code> para reducir el peso de transferencia y mejorar el
                    rendimiento de carga.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body p-4">
                  <h2 className="h5 fw-bold text-dark mb-3">Vídeo explicativo sobre Supabase</h2>
                  <div className="ratio ratio-16x9 rounded overflow-hidden border">
                    <iframe
                      src="https://www.youtube.com/embed/zBZgdTb-dns"
                      title="Supabase in 100 Seconds"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <p className="text-muted small mt-2 mb-0">
                    Introducción técnica a Supabase como Backend-as-a-Service (BaaS) basado en PostgreSQL.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default AboutPage;
