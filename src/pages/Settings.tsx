import React from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icon';

export const Settings: React.FC = () => {
  const { t } = useApp();

  return (
    <section className="view">
      <div className="card">
        <div className="stub">
          <div className="stub-ic">
            <Icon name="settings" size={24} strokeWidth={1.5} />
          </div>
          <h3>{t('stub_set_t')}</h3>
          <p>{t('stub_set_p')}</p>
        </div>
      </div>
    </section>
  );
};
