export const demoOrders = [
  { id: 'DEMO-1', label: 'Demo 1' },
  { id: 'DEMO-2', label: 'Demo 2' },
  { id: 'DEMO-3', label: 'Demo 3' },
];

export const orderTableData = {
  'DEMO-1': {
    order: 'WO-2024-0341',
    productNumber: 'AERO-FWD-MK2',
    projectName: 'Aero Structure X1',
    customer: 'Hindustan Aeronautics Ltd.',
    quantity: 20,
    inHouseParts: 45,
    outsourcedParts: 12,
  },
  'DEMO-2': {
    order: 'WO-2024-0587',
    productNumber: 'WINGASM-C150',
    projectName: 'Wing Assembly MK-II',
    customer: 'Bharat Electronics Ltd.',
    quantity: 15,
    inHouseParts: 38,
    outsourcedParts: 8,
  },
  'DEMO-3': {
    order: 'WO-2024-0812',
    productNumber: 'NACELLE-R200',
    projectName: 'Nacelle System S30',
    customer: 'DRDO - Aeronautical Dev. Est.',
    quantity: 10,
    inHouseParts: 22,
    outsourcedParts: 5,
  },
};

export const bomTree = {
  id: 'root',
  label: 'Demo Product',
  type: 'PRODUCT',
  children: [
    {
      id: 'demo-asm',
      label: 'Demo Assembly',
      type: 'ASSEMBLY',
      children: [
        { id: 'demo-part-1', label: 'Demo In House Part 1', type: 'IN-HOUSE', children: [] },
        { id: 'demo-part-2', label: 'Demo In House Part 2', type: 'IN-HOUSE', children: [] },
      ],
    },
    { id: 'demo-part-3', label: 'Demo In House Part 3', type: 'IN-HOUSE', children: [] },
    { id: 'demo-part-4', label: 'Demo In House Part 4', type: 'IN-HOUSE', children: [] },
  ],
};

export const inspectionRows = [
  {
    opNumber: 'OP10',
    description: 'TURNING 1ST OPERATION',
    ftpStatus: 'Approved',
    hasPlan: true,
    hasData: true,
    requiredQty: 20,
    completedQty: 0,
    acceptedQty: 0,
    rejectedQty: 0,
    yieldPct: 0,
  },
  {
    opNumber: 'OP20',
    description: 'TURNING 2ND OPERATION',
    ftpStatus: 'Pending',
    hasPlan: true,
    hasData: true,
    requiredQty: 20,
    completedQty: 0,
    acceptedQty: 0,
    rejectedQty: 0,
    yieldPct: 0,
  },
  {
    opNumber: 'OP30',
    description: 'DEBURR',
    ftpStatus: 'Pending',
    hasPlan: false,
    hasData: false,
    requiredQty: 20,
    completedQty: 0,
    acceptedQty: 0,
    rejectedQty: 0,
    yieldPct: 0,
  },
  {
    opNumber: 'OP40',
    description: 'INSPECTION',
    ftpStatus: 'Pending',
    hasPlan: false,
    hasData: false,
    requiredQty: 20,
    completedQty: 0,
    acceptedQty: 0,
    rejectedQty: 0,
    yieldPct: 0,
  },
];

export const reportCategories = [
  { id: 'ipid', label: 'IPID Reports' },
  { id: 'final', label: 'Final Reports' },
];
