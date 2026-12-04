import * as migration_20261127_192050_initial from './20261127_192050_initial';
import * as migration_20261204_121655 from './20261204_121655';

export const migrations = [
  {
    up: migration_20261127_192050_initial.up,
    down: migration_20261127_192050_initial.down,
    name: '20261127_192050_initial',
  },
  {
    up: migration_20261204_121655.up,
    down: migration_20261204_121655.down,
    name: '20261204_121655'
  },
];
