import * as migration_20261127_192050_initial from './20261127_192050_initial';
import * as migration_20261204_121655 from './20261204_121655';
import * as migration_20261204_134414 from './20261204_134414';
import * as migration_20261204_152123_general_info from './20261204_152123_general_info';
import * as migration_20261204_155317 from './20261204_155317';

export const migrations = [
  {
    up: migration_20261127_192050_initial.up,
    down: migration_20261127_192050_initial.down,
    name: '20261127_192050_initial',
  },
  {
    up: migration_20261204_121655.up,
    down: migration_20261204_121655.down,
    name: '20261204_121655',
  },
  {
    up: migration_20261204_134414.up,
    down: migration_20261204_134414.down,
    name: '20261204_134414',
  },
  {
    up: migration_20261204_152123_general_info.up,
    down: migration_20261204_152123_general_info.down,
    name: '20261204_152123_general_info',
  },
  {
    up: migration_20261204_155317.up,
    down: migration_20261204_155317.down,
    name: '20261204_155317'
  },
];
