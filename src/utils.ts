
/* IMPORT */

import type {Node} from 'regexp-simple-parser';

/* MAIN */

const hasCapturingGroup = ( node: Node ): boolean => {

  if ( node.type === 'group' && node.subtype === 'capturing' ) {

    return true;

  } else if ( 'children' in node ) {

    return node.children.some ( hasCapturingGroup );

  } else {

    return false;

  }

};

/* EXPORT */

export {hasCapturingGroup};
