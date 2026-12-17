'use client';

import { useEffect, useState } from 'react';
import { IconMapPin } from '@tabler/icons-react';
import styles from './HomePage.module.css';

const clock = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo',
  hour: '2-digit',
  minute: '2-digit',
});
export function LocalTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className={styles.place}>
      <IconMapPin size={16} /> Florianópolis, BR {time && <time dateTime={time}>{time}</time>}
    </div>
  );
}
