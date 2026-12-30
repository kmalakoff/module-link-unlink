export { default as linkModule } from './link-module.ts';
export type * from './types.ts';
export { default as unlinkModule } from './unlink-module.ts';

import { default as linkModule } from './link-module.ts';
import { default as unlinkModule } from './unlink-module.ts';
export default { linkModule, unlinkModule };
