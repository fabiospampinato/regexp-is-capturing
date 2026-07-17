
/* IMPORT */

import parse from 'regexp-simple-parser';
import {hasCapturingGroup} from './utils';

/* MAIN */

const isCapturing = ( re: RegExp ): boolean => {

  return hasCapturingGroup ( parse ( re ) );

};

/* EXPORT */

export default isCapturing;
