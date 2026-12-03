import {spawnDoll} from '../city-v1.3/people.js';

export function spawnKeeper() {
  return spawnDoll({
    kind:'叔叔',acc:'飼育員',hair:'側分',glasses:false,
    skinColor:'#dbab83',hairColor:'#503b31',
  });
}
