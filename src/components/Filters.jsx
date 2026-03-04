import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setLocation, setForm, toggleFeature, resetFilters } from "../redux/filtersSlice";

export default function FilterPanel({ onReset }) {
  const dispatch = useDispatch();
  const { location, form, features } = useSelector((state) => state.filters);

  const handleLocationChange = (e) => dispatch(setLocation(e.target.value));
  const handleFormChange = (e) => dispatch(setForm(e.target.value));
  const handleFeatureChange = (feature) => dispatch(toggleFeature(feature));
  const handleReset = () => {
    dispatch(resetFilters());
    if (onReset) onReset();
  };

  return (
    <div className="filter-panel" style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={handleLocationChange}
        className="input-location"
        style={{ marginRight: "10px" }}
      />

      <select value={form} onChange={handleFormChange} className="select-form" style={{ marginRight: "10px" }}>
        <option value="">All types</option>
        <option value="alcove">Alcove</option>
        <option value="fullyIntegrated">Fully Integrated</option>
        <option value="panelTruck">Panel Truck</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={features.includes("AC")}
          onChange={() => handleFeatureChange("AC")}
        /> AC
      </label>

      <label style={{ marginLeft: "10px" }}>
        <input
          type="checkbox"
          checked={features.includes("kitchen")}
          onChange={() => handleFeatureChange("kitchen")}
        /> Kitchen
      </label>

      <button onClick={handleReset} style={{ marginLeft: "10px", cursor: "pointer" }}>
        Reset
      </button>
    </div>
  );
}