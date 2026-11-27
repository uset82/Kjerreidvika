const dimensionStates = {
  bound: 'Bound in model',
  provisional: 'Provisional',
  unassigned: 'Unassigned',
};
const angleStates = {
  'photo-estimate': 'Photo estimate',
  conditional: 'Conditional',
  'model-only': 'Model only',
  confirmed: 'Confirmed',
};

function supports(record, property, states) {
  return record && typeof record.label === 'string' && record.label.trim()
    && typeof record[property] === 'number' && Number.isFinite(record[property])
    && Object.hasOwn(states, record.status);
}

function isModelPoint(point) {
  return Array.isArray(point) && point.length === 3
    && point.every((coordinate) => typeof coordinate === 'number' && Number.isFinite(coordinate));
}

function toViewerPoint([x, y, z]) {
  return [x, z, -y];
}

function modelSegment(record) {
  if (!['bound', 'provisional'].includes(record.status) || !isModelPoint(record.start_m) || !isModelPoint(record.end_m)) return null;
  const length = Math.hypot(...record.end_m.map((value, index) => value - record.start_m[index]));
  if (length === 0 || Math.abs(length - record.value_m) > 0.002) return null;
  return [toViewerPoint(record.start_m), toViewerPoint(record.end_m)];
}

export function measurementRows(data, revision) {
  if (data.schema_version !== 1 || data.revision !== revision || data.units !== 'm'
    || !Array.isArray(data.dimensions) || !Array.isArray(data.angles)) {
    throw new Error('Unsupported measurement data.');
  }

  const dimensions = data.dimensions.filter((record) => supports(record, 'value_m', dimensionStates)).map((record) => ({
    label: record.label,
    value: `${record.value_m.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 3, useGrouping: false })} m`,
    provisional: record.status === 'provisional',
    status: dimensionStates[record.status],
    note: record.note,
    segment: modelSegment(record),
  }));
  const angles = data.angles.filter((record) => supports(record, 'degrees', angleStates)).map((record) => ({
    label: record.label,
    value: `${Number(record.degrees.toFixed(2))}°`,
    status: angleStates[record.status],
    reference: record.reference,
    note: record.note,
  }));
  return [...dimensions, ...angles];
}

