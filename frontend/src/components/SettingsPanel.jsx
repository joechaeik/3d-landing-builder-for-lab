import React, { useState, useEffect } from 'react';
import { EQUIPMENT_TYPES } from '../equipmentTypes';

export default function SettingsPanel({
  experiment,
  selectedEquipment,
  onUpdateExperiment,
  onUpdateEquipment,
  onDeleteEquipment,
  onSelectEquipment,
}) {
  const [editValues, setEditValues] = useState({});

  // selectedEquipment?.id만 감시 → 같은 장비의 API 응답이 와도 슬라이더 값을 덮어쓰지 않음
  useEffect(() => {
    if (selectedEquipment) {
      setEditValues({
        position_x: selectedEquipment.position_x,
        position_y: selectedEquipment.position_y,
        position_z: selectedEquipment.position_z,
        rotation_y: selectedEquipment.rotation_y,
        scale: selectedEquipment.scale,
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEquipment?.id]);

  const handleEquipmentChange = (field, value) => {
    const numVal = parseFloat(value);
    if (isNaN(numVal)) return;
    const newValues = { ...editValues, [field]: numVal };
    setEditValues(newValues);
    onUpdateEquipment(selectedEquipment.id, { [field]: numVal });
  };

  const typeInfo = selectedEquipment ? EQUIPMENT_TYPES[selectedEquipment.type] : null;

  return (
    <div className="settings-panel">
      {/* Header */}
      <div className="panel-header">
        <h2 className="panel-title">📋 설정</h2>
      </div>

      {/* Experiment info */}
      <div className="panel-section">
        <h3 className="section-title">🔬 실험 정보</h3>
        {experiment && (
          <div className="form-group">
            <label>실험 이름</label>
            <input
              type="text"
              value={experiment.name}
              onChange={(e) => onUpdateExperiment({ name: e.target.value })}
              className="form-input"
            />
            <label>테이블 크기 (mm)</label>
            <div className="size-inputs">
              <div className="size-field">
                <span className="size-label">W</span>
                <input
                  type="number"
                  value={experiment.width}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    if (!isNaN(val) && val > 0) onUpdateExperiment({ width: val });
                  }}
                  className="form-input"
                />
              </div>
              <span className="size-separator">×</span>
              <div className="size-field">
                <span className="size-label">D</span>
                <input
                  type="number"
                  value={experiment.depth}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    if (!isNaN(val) && val > 0) onUpdateExperiment({ depth: val });
                  }}
                  className="form-input"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Equipment list */}
      <div className="panel-section">
        <h3 className="section-title">
          📦 배치된 장비 ({experiment?.equipment?.length || 0})
        </h3>
        <div className="equipment-list">
          {experiment?.equipment?.map((eq) => {
            const info = EQUIPMENT_TYPES[eq.type];
            return (
              <div
                key={eq.id}
                className={`equipment-item ${selectedEquipment?.id === eq.id ? 'selected' : ''}`}
                onClick={() => onSelectEquipment(eq)}
              >
                <span className="eq-icon">{info?.icon}</span>
                <span className="eq-name">{eq.name}</span>
                <button
                  className="eq-delete"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteEquipment(eq.id);
                  }}
                  title="삭제"
                >
                  ✕
                </button>
              </div>
            );
          })}
          {(!experiment?.equipment || experiment.equipment.length === 0) && (
            <div className="empty-list">배치된 장비가 없습니다</div>
          )}
        </div>
      </div>

      {/* Selected equipment details */}
      {selectedEquipment && typeInfo && (
        <div className="panel-section">
          <h3 className="section-title">
            {typeInfo.icon} {typeInfo.name} 설정
          </h3>
          <div className="form-group">
            <label>위치 X</label>
            <input
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={editValues.position_x || 0}
              onChange={(e) => handleEquipmentChange('position_x', e.target.value)}
              className="form-slider"
            />
            <span className="slider-value">{(editValues.position_x || 0).toFixed(1)}</span>

            <label>위치 Z</label>
            <input
              type="range"
              min="-3"
              max="3"
              step="0.1"
              value={editValues.position_z || 0}
              onChange={(e) => handleEquipmentChange('position_z', e.target.value)}
              className="form-slider"
            />
            <span className="slider-value">{(editValues.position_z || 0).toFixed(1)}</span>

            <label>회전 (Y축)</label>
            <input
              type="range"
              min="0"
              max={String(Math.PI * 2)}
              step="0.1"
              value={editValues.rotation_y || 0}
              onChange={(e) => handleEquipmentChange('rotation_y', e.target.value)}
              className="form-slider"
            />
            <span className="slider-value">{((editValues.rotation_y || 0) * 180 / Math.PI).toFixed(0)}°</span>

            <label>스케일</label>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={editValues.scale || 1}
              onChange={(e) => handleEquipmentChange('scale', e.target.value)}
              className="form-slider"
            />
            <span className="slider-value">{(editValues.scale || 1).toFixed(1)}x</span>
          </div>
        </div>
      )}
    </div>
  );
}
