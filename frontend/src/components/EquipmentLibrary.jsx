import React from 'react';
import { EQUIPMENT_LIST } from '../equipmentTypes';

export default function EquipmentLibrary({ onAddEquipment }) {
  return (
    <div className="equipment-library">
      <h3 className="section-title">🧪 장비 추가</h3>
      <div className="equipment-grid">
        {EQUIPMENT_LIST.map((eq) => (
          <button
            key={eq.id}
            className="equipment-card"
            onClick={() => onAddEquipment(eq.id)}
            title={eq.description}
          >
            <span className="equipment-card-icon">{eq.icon}</span>
            <span className="equipment-card-name">{eq.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
