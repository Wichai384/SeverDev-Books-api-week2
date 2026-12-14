export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R8',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 150,
    year: 2566,
  },
  {
    id: 2,
    name: 'GoPro Hero10',
    type: 'camera',
    status: 'available',
    pricePerDay: 100,
    year: 2564,
  },
  {
    id: 3,
    name: 'GoPro Hero12',
    type: 'camera',
    status: 'repair',
    pricePerDay: 100,
    year: 2566,
  },
  {
    id: 4,
    name: 'ASUS TUF Gaming F16',
    type: 'laptop',
    status: 'available',
    pricePerDay: 300,
    year: 2565,
  },
  {
    id: 5,
    name: 'ASUS TUF Gaming F16',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 350,
    year: 2566,
  },
  {
    id: 6,
    name: 'ASUS TUF Gaming F15',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 350,
    year: 2566,
  },
  {
    id: 7,
    name: 'Color Sensor',
    type: 'sensor',
    status: 'available',
    pricePerDay: 50,
    year: 2565,
  },
  {
    id: 8,
    name: 'Gyro Sensor',
    type: 'sensor',
    status: 'available',
    pricePerDay: 50,
    year: 2565,
  },
  {
    id: 9,
    name: 'projector1',
    type: 'projector',
    status: 'available',
    pricePerDay: 200,
    year: 2550,
  },
  {
    id: 10,
    name: 'projector2',
    type: 'projector',
    status: 'available',
    pricePerDay: 200,
    year: 2550,
  },
];
