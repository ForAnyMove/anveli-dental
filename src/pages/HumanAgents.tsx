import React from 'react';
import { useApp } from '../context/AppContext';
import { Icon } from '../components/Icon';

export const HumanAgents: React.FC = () => {
  const { t } = useApp();

  return (
    <section className="view">
      <div className="card">
        <div className="stub">
          <div className="stub-ic">
            <Icon name="users" size={24} strokeWidth={1.5} />
          </div>
          <h3>{t('stub_agents_t')}</h3>
          <p>{t('stub_agents_p')}</p>
        </div>
      </div>
    </section>
  );
};
