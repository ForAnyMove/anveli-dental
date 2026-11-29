import React from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icon';

export const HubSpot: React.FC = () => {
  const { t } = useApp();

  return (
    <section className="view">
      <div className="card">
        <div className="stub">
          <div className="stub-ic">
            <Icon name="activity" size={24} strokeWidth={1.5} />
          </div>
          <h3>{t('stub_hub_t')}</h3>
          <p>{t('stub_hub_p')}</p>
        </div>
      </div>
    </section>
  );
};
