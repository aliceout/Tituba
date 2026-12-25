import * as migration_20260813_141537_schema_initial from './20260813_141537_schema_initial';
import * as migration_20260815_084824_marqueur_demo_et_preparation from './20260815_084824_marqueur_demo_et_preparation';
import * as migration_20261225_221207_payload_3_97 from './20261225_221207_payload_3_97';

export const migrations = [
  {
    up: migration_20260813_141537_schema_initial.up,
    down: migration_20260813_141537_schema_initial.down,
    name: '20260813_141537_schema_initial',
  },
  {
    up: migration_20260815_084824_marqueur_demo_et_preparation.up,
    down: migration_20260815_084824_marqueur_demo_et_preparation.down,
    name: '20260815_084824_marqueur_demo_et_preparation',
  },
  {
    up: migration_20261225_221207_payload_3_97.up,
    down: migration_20261225_221207_payload_3_97.down,
    name: '20261225_221207_payload_3_97'
  },
];
