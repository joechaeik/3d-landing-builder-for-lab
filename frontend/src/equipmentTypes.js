/* ── Equipment Type Definitions ── */

export const EQUIPMENT_TYPES = {
  beaker: {
    id: 'beaker',
    name: '비커',
    nameEn: 'Beaker',
    icon: '🧪',
    color: '#64b5f6',
    opacity: 0.6,
    description: '투명 유리 비커',
  },
  flask: {
    id: 'flask',
    name: '플라스크',
    nameEn: 'Flask',
    icon: '⚗️',
    color: '#81d4fa',
    opacity: 0.6,
    description: '삼각 플라스크',
  },
  light_source: {
    id: 'light_source',
    name: '라이트소스',
    nameEn: 'Light Source',
    icon: '💡',
    color: '#ffee58',
    opacity: 1.0,
    description: '광원 장치',
  },
  power_supply: {
    id: 'power_supply',
    name: '파워 서플라이',
    nameEn: 'Power Supply',
    icon: '🔌',
    color: '#90a4ae',
    opacity: 1.0,
    description: 'DC 파워 서플라이',
  },
  pc: {
    id: 'pc',
    name: 'PC 본체',
    nameEn: 'PC Tower',
    icon: '🖥️',
    color: '#37474f',
    opacity: 1.0,
    description: '데스크탑 PC 본체',
  },
  monitor: {
    id: 'monitor',
    name: '모니터',
    nameEn: 'Monitor',
    icon: '🖥️',
    color: '#263238',
    opacity: 1.0,
    description: 'LCD 모니터',
  },
};

export const EQUIPMENT_LIST = Object.values(EQUIPMENT_TYPES);
