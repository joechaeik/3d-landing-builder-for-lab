import React, { useState, useEffect, useCallback } from 'react';
import TableScene from './components/TableScene';
import SettingsPanel from './components/SettingsPanel';
import EquipmentLibrary from './components/EquipmentLibrary';
import { EQUIPMENT_TYPES } from './equipmentTypes';
import * as api from './api';
import './App.css';

export default function App() {
  const [experiment, setExperiment] = useState(null);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusMsg, setStatusMsg] = useState('Ready');

  // Load or create default experiment
  useEffect(() => {
    loadExperiment();
  }, []);

  const loadExperiment = async () => {
    setLoading(true);
    try {
      const experiments = await api.listExperiments();
      if (experiments.length > 0) {
        const exp = await api.getExperiment(experiments[0].id);
        setExperiment(exp);
        setStatusMsg(`Loaded: ${exp.name}`);
      } else {
        const newExp = await api.createExperiment({ name: 'My First Experiment' });
        const exp = await api.getExperiment(newExp.id);
        setExperiment(exp);
        setStatusMsg('Created new experiment');
      }
    } catch (err) {
      setError(err.message);
      setStatusMsg('Error loading experiment');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateExperiment = useCallback(async (data) => {
    if (!experiment) return;
    try {
      const updated = await api.updateExperiment(experiment.id, data);
      setExperiment((prev) => ({ ...prev, ...updated }));
      setStatusMsg('Experiment updated');
    } catch (err) {
      setStatusMsg('Failed to update experiment');
    }
  }, [experiment]);

  const handleAddEquipment = useCallback(async (typeId) => {
    if (!experiment) return;
    const typeInfo = EQUIPMENT_TYPES[typeId];
    if (!typeInfo) return;

    const count = (experiment.equipment || []).filter((e) => e.type === typeId).length;
    const data = {
      type: typeId,
      name: `${typeInfo.name} ${count + 1}`,
      position_x: (Math.random() - 0.5) * 4,
      position_y: 0,
      position_z: (Math.random() - 0.5) * 2,
      rotation_x: 0,
      rotation_y: 0,
      rotation_z: 0,
      scale: 1.0,
      parameters: '{}',
    };

    try {
      const newEq = await api.addEquipment(experiment.id, data);
      setExperiment((prev) => ({
        ...prev,
        equipment: [...(prev.equipment || []), newEq],
      }));
      setSelectedEquipment(newEq);
      setStatusMsg(`Added: ${typeInfo.name}`);
    } catch (err) {
      setStatusMsg('Failed to add equipment');
    }
  }, [experiment]);

  const handleUpdateEquipment = useCallback(async (equipmentId, data) => {
    if (!experiment) return;
    try {
      const updated = await api.updateEquipment(experiment.id, equipmentId, data);
      setExperiment((prev) => ({
        ...prev,
        equipment: prev.equipment.map((eq) => (eq.id === equipmentId ? updated : eq)),
      }));
      setSelectedEquipment((prev) => (prev?.id === equipmentId ? updated : prev));
    } catch (err) {
      setStatusMsg('Failed to update equipment');
    }
  }, [experiment]);

  const handleDeleteEquipment = useCallback(async (equipmentId) => {
    if (!experiment) return;
    try {
      await api.deleteEquipment(experiment.id, equipmentId);
      setExperiment((prev) => ({
        ...prev,
        equipment: prev.equipment.filter((eq) => eq.id !== equipmentId),
      }));
      if (selectedEquipment?.id === equipmentId) {
        setSelectedEquipment(null);
      }
      setStatusMsg('Equipment removed');
    } catch (err) {
      setStatusMsg('Failed to delete equipment');
    }
  }, [experiment, selectedEquipment]);

  const handleSelectEquipment = useCallback((eq) => {
    setSelectedEquipment(eq);
  }, []);

  const handleTableClick = useCallback(() => {
    setSelectedEquipment(null);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>Loading experiment...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <h2>⚠️ Error</h2>
        <p>{error}</p>
        <p className="error-hint">백엔드 서버가 실행 중인지 확인하세요 (port 8000)</p>
        <button onClick={loadExperiment} className="retry-btn">Retry</button>
      </div>
    );
  }

  return (
    <div className="app">
      {/* Top bar */}
      <header className="app-header">
        <div className="header-left">
          <span className="logo">🔬</span>
          <h1 className="app-title">3D Lab Experiment Builder</h1>
        </div>
        <div className="header-right">
          <button className="header-btn" onClick={loadExperiment} title="새로고침">
            🔄
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="app-main">
        {/* 3D Viewport */}
        <div className="viewport">
          <TableScene
            experiment={experiment}
            selectedEquipmentId={selectedEquipment?.id}
            onSelectEquipment={handleSelectEquipment}
            onTableClick={handleTableClick}
          />
        </div>

        {/* Side panel */}
        <aside className="side-panel">
          <EquipmentLibrary onAddEquipment={handleAddEquipment} />
          <SettingsPanel
            experiment={experiment}
            selectedEquipment={selectedEquipment}
            onUpdateExperiment={handleUpdateExperiment}
            onUpdateEquipment={handleUpdateEquipment}
            onDeleteEquipment={handleDeleteEquipment}
            onSelectEquipment={handleSelectEquipment}
          />
        </aside>
      </main>

      {/* Status bar */}
      <footer className="status-bar">
        <span className="status-dot"></span>
        <span>{statusMsg}</span>
        <span className="status-info">
          Equipment: {experiment?.equipment?.length || 0} | Table: {experiment?.width}×{experiment?.depth}mm
        </span>
      </footer>
    </div>
  );
}
